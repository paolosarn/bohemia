# BOHEMIA -- THE SETTINGS CARD OPENS IN ONE PAINT, AND THE GAME PAUSES UNDER IT (UI EIGHT, 12/5/26; BUILD 12/5w)
# UI SEVEN's NEXT (1) and (2), in order; VAMILY rules 480(b)(c), 482(a)(c), 495(a)(b)(e), 512(c)(d); rule 515(a) left room for

PAOLO 11/26: 'make sure fps is never choppy for nothing'. UI FIVE, SIX and SEVEN each measured the settings card's open on the slowed
phone (1 to 4 frames over 50 ms, the first open the worst) and UI SEVEN wrote the way: keep the card laid out while it is closed.
This round did that at the root, and followed the measurement past it: five more causes were in the same open, and one at rest.

## 1. MEASURED FIRST (main 6c83cf271, the demo upright, a phone 390 x 844, the CPU slowed four times, the GPU drawing the canvases)

Tools: a frame-gap sampler, the browser's trace (devtools.timeline) on the renderer's main thread, and its own invalidation tracking
(disabled-by-default-devtools.timeline.invalidationTracking), which names the node and the reason for every restyle. Scratch, not shipped.

Over a town (the stranger's start, Homeless), six opens by a finger on the phone's SETTINGS: 11 to 15 frames a second, 18 to 23 frames over
50 ms in the 1.5 s after the tap, the worst 200 to 300 ms. The page with nothing opened: about 10 frames a second. THE TOWN drew every
frame under a card that covers the whole glass and darkens it to a fifth (its loop, drawPeople and fill, a second of every 1.5 s).
Over the map: 53 to 60 frames a second, 2 to 3 frames over 50 ms an open (the control: under 1), about 110 ms more restyling and 17 ms more
layout than at rest.

WHERE THE OPEN WENT (the trace and the invalidation tracking, one open at a time):
(1) THE CARD FROM NOTHING: display none to flex, its first style pass (318 elements, 17 ms at 4x) and layout in MOTION's observer.
(2) TWO GROWS: every open logged the pop layer's 'in' and MOTION's 'in' (and on close two folds): the pop layer's settings row had no door
    to MOTION, the same double grow UI SIX fixed for the loot screen (row 779).
(3) THE PHONE'S ROWS BUILT THREE TIMES: settingsRows threw away and rebuilt its 33 nodes on the gear's tap, on the card's 'on' and in
    settingsOpen, every open, and scrollIntoView'd a card that never scrolls.
(4) THE FIRST OPEN MOVED THE CARD: it was born inside #app (hidden until BEGIN, never laid out) and BohemiaSettings.open moved it to the
    page's top level on the first open, throwing its layout away under his finger; the shell built its own ALL and TEXT bars on that first
    open too; so the fit measured the whole card again, three steps deep (each step a class on #setwrap that restyles the card through the
    :has() rules).
(5) THE SAME WORDS WRITTEN AGAIN: the kill cams row, the buzz row and the difficulty row rewrote their words on every open; a text node
    replaced is, through the page's 37 :has() rules, a whole-body restyle ('Invalidation set invalidates subtree,
    allDescendantsMightBeInvalid', on BODY).
(6) AT REST: the MUSIC tab's sound line (statusLine, the alpha's shell) rewrote itself whole every 700 ms with the same words: on the map at
    rest that was the page's only whole-body restyle (5 in 3 s, every element on the glass styled again each time).

## 2. BUILT (each where its cause lives; rule 495)

- THE CARD IS LAID OUT WHILE CLOSED (the alpha's #setwrap rule): display flex always; closed it is visibility hidden (no finger, no key,
  no reader) and content-visibility hidden (its rows skipped while the page restyles, their layout kept); open, both visible. A browser
  without content-visibility hides it the same way. MEASURED why both: visibility alone made the idle page pay for the card on every
  whole-body restyle (318 elements a pass instead of about 200).
- THE CARD'S HOME FROM BOOT (slices/bohemia_settings.js home(), called at boot and by open): the page's top level; nothing moves it under
  his finger. The shell's bars painted at boot (the alpha, load(); wire(); paintVol()...). The phone's rows laid when the phone is built
  (slices/bohemia_phone.js build -> settingsRows) and built again only when what they say changed (box.__h). scrollIntoView gone.
- ONE GROW (slices/bohemia_ui_nothing_pops.js): one table of MOTION's doors (MOTION_DOORS: spoils, settings); the settings row names its
  door, so MOTION grows and folds it and this layer does neither while MOTION is on. MOTION's fold keeps the card seen, rows and all, while
  it folds (slices/bohemia_motion.js: 'visibility' and 'content-visibility' kept and put back; REAL_KEYS carries both).
- THE FIT LOOKS, IT DOES NOT MEASURE AGAIN (slices/bohemia_ui_no_scroll.js): the settings box is 'still' (its 'on' is not in its shape) and
  keyed on the start screen's class; an open asks the fit to look (lookAgain: fitted only if the shape changed); refreshBox, now unused,
  retired.
- NOTHING WRITTEN WITH THE SAME WORDS: the shell's MUTE, MOTION, EVENTS; the sliders' numbers and FLASH (bohemia_settings.js); KILL CAMS
  (slices/bohemia_killcams.js); FIGHTS (slices/bohemia_difficulty.js); BUZZ (engine/bohemia_haptics.js); the MUSIC tab's sound line (the
  alpha's statusLine, el.__said).
- THE GAME PAUSES UNDER THE CARD (Battle Brothers' menu stops the world; ours keeps the last picture, dimmed): BohemiaSettings.covers()
  (the card or the VOTE surface on) is the one question; the town's loop asks it (BOHEMIA_SETTLEMENT_SCREEN.html townUnderTheCard, beside
  townUnderCrew in UI FIVE's block: the town draws nothing, looks again eight times a second, its sounds go on) and the map's
  mapUnderAPlace asks it first (its render held; its canvas stays on the glass, it leaves only under a place's opaque frame).
  window.__SET_PLACE_DRAWS_UNDER = true: the old way. A BRIGHT step taken on the card shows on the world when the card goes; the
  calibration man on the card is its live picture, as rule 73 built it (the world under the card is a fifth as bright anyway).
- UI SEVEN's NEXT (2): the phone's tapped words (#bohroundtip) leave with the status line: a building's sheet opened under them (the phone
  steps aside) or another screen (bohemia_phone.js tick -> roundTipGo).
- RULE 482, THE PHONE'S OWN TICK (found on the way, UI's own piece): every 200 ms the phone found the game's pages by searching each page
  for iframes (frames(): querySelectorAll over the shell's 11,560 elements, several times a tick). MEASURED, the demo on the map at 4x, a
  CPU profile of 5 s: the tick 218 ms, 120 of it that search. NOW frames() reads the window's own list of its frames (w.frames, kept by
  the browser): the tick 70 ms in the same 5 s. Every caller (the crew screen's door, the shop's step aside, the paint to every page) goes
  through it.

## 3. MEASURED AFTER (the same tools, old files served from git beside the new on the same boot; two or three boots each)

OVER A TOWN (the stranger's start), a warm open:
| phase | before | now |
| the 1.5 s of the open | 11 to 13 fps, 16 to 19 frames over 50 ms, worst 200 to 233 ms | 42 to 45 fps, 7 to 8 over 50 ms, worst 150 to 167 ms |
| the card standing open, 2 s | 7 to 11 fps, 13 to 22 over 50 ms | 52 to 55 fps, 1 to 2 over 50 ms |
| the close | 12 to 14 fps | 13 to 16 fps (the town drawing again at its own pace: 10 fps at 4x with nothing open, NOT this lane's) |
OVER THE MAP (the stranger's start), a warm open: style work 146 to 158 -> 88 to 100 ms, layout 18 to 24 -> 11 to 12, paint 99 to 106 -> 33;
worst frame 133 -> 67 to 83 ms; the close 116 to 161 -> 39 to 41 ms of style, paint 70 to 81 -> 14 to 17, worst 200 to 250 -> 67 ms.
AT REST ON THE MAP: style 61 to 92 ms in 3 s -> 0 to 20 (the sound line).
THE FIRST OPEN (no open before it), on the map: worst 150 to 233 -> 83 to 133 ms, 3 to 7 -> 1 to 4 frames over 50 ms, style 154 to 301 ->
85 to 147 ms, paint 74 to 196 -> 50 to 69 ms.
THE FOG-LIFTED VALLEY (the gates' map): the open 42 to 53 -> 55 to 60 fps; the close 45 -> 59 to 62 fps; standing the same (55 to 59).
WHAT AN OPEN SCHEDULES NOW (invalidation tracking): two style changes, the card's 'on' and the phone's 'behind'. Before: six whole-body
restyles, the fit's three class steps and the rows' rewrites.

AFTER THE REBASE onto main c728eea1a (52 commits later; the town and the board heavier): the gate's F1 in one boot over Caravans with the
board planned: the pause 54.1 and 57.7 frames a second, the town drawing under the card (the old way, its switch) 9.0, the town alone 9.5.
While JOBS' planner still plans the board (its slices 165 to 350 ms each at 4x, FireIdleCallback): 17.5 against about 6. THE OPEN'S FIRST
300 ms ARE NOT THE CARD'S: from the finger to pointerdown 177 to 237 ms, to the click 269 to 333 ms, the card 'on' 19 to 29 ms after the
click; the town's own frames (about 35 ms of drawing each at 4x) hold his finger before the card is asked.

## 4. ROOM FOR THE SHAKE SWITCH (rule 515(a), FIGHT SCREEN SEVEN's)

Measured by planting rows beside FLASH: upright (390 x 844) the card stands at its third step, 787 px of 844, and ONE more switch row fits
(it fills the grid's hole: the card does not grow); a second runs 3 px over. On its side (844 x 390) two fit. So the shake switch has its
place: one row beside FLASH (slices/bohemia_settings.js rows(), after the FLASH line, the same row() and a button like flashBtn), nothing
else added upright without taking one away. This lane did not touch flashBtn or the FLASH line, so the fight's lane's switch lands
without a conflict.

## 5. THE GATE: THE SETTINGS CARD OPENS IN ONE PAINT (gates/the_settings_card_opens_in_one_paint_gate.js), 30/0 (F1 run alone: it counts frames)

On the demo upright (in Caravans through the map's door) and on its side and the alpha upright (on the map): S1 closed, laid out and unseen;
S2 the first open builds nothing (pieces, fit, writes); S3 one grow; S4 it works (the MUSIC slider, BACK TO THE GAME); S5 it folds seen;
S6 the place rests under it (the town draws 0 pictures, the map's render held) and draws again after; S7 the round's words go with the
phone; S8 at rest nothing is written whole; S9 nothing threw. F1 the slowed phone over Caravans, one boot: the pause against the old way
(the town drawing under the card), at least 1.6 times (54 to 58 against 9). PLANTED: the place drawing under the card, the rows rebuilt on every open, the pop layer's grow: S2, S3, S6 red.

## 5b. THE NEIGHBOURS (rule 13(a); run on the rebased tree, two at a time, the frame counts again alone)

GREEN: ONE DOOR, ONE GROW 10/0; NOTHING POPS 38/0; VOTE TAB 66/0; THE MAP'S KEYS 11/0; THE DAYS ONCE; THE CAMP RESTS ON THE KEY 10/0 (it
reads mapUnderAPlace); NO TWO TEXTS OVERLAP ON THE DEMO 14/0 (the hidden card's words are not on the glass); DEMO BUILD 25/0 (the re-cut);
THE KILL CAMS 9/0; THE ROUND READS 22/0 alone (R6 RE-AIMED: the board's sheet it opened to count is shut first, as he would; with a sheet
open the phone is off the glass and its tapped words go with it, which is UI SEVEN's NEXT (2)).
THE SETTINGS LEGS OF OTHERS' GATES GREEN: SCROLLING IS ILLEGAL N4 the card upright, sideways and the computer 24 of 24 rows (its one red
N3, the board's sheet 55% on its side, is JOBS' ask row 669, quarantined); THE UI MORPHS EVERYWHERE map>settings 57 to 59 fps, worst 33 ms
both ways; ONE SONG ONLY O10 the sliders (its one red O8, the music machine's hits); ONE HUD EVERYWHERE 'SETTINGS in the fight opens over
the fight' (the gate quarantined, UI's, 11/10); NO TOP BAR IN THE FIGHT 61/1 (its plant; quarantined, ask row 678); THE PHONE 221/3 (the
three: a fight that never opened).
RE-AIMED (closed is not on the glass, not display none): settings_gate.js's QUIT leg (the gate crashes before it on main too: 'the district
kit is not loaded yet'), the_phone_is_the_door_gate.js setOn, tools/bohemia_fight_screen_on_the_page.js.
RED ON MAIN, NOT THIS ROUND'S (main's files served in this tree): SETTINGS IN OUR MATERIALS (the gear never opens the card in its walk, the
same on main), DERIVED FRESH (records/BOHEMIA_SURFACE_AUDIT_8_15_26.md 'painter-sorted bodies 1/2 -> 0/2': body_sort left the city world
with PLUMBER NINE's modules; maybe a false reading, the audit scans pages only -> PLUMBER). THE BIG HOUSES SAY THEIR PRICE B6 (the
price moving at 1,050: red on main's files too, two walks; UI SEVEN's gate against JOBS' newer price steps -> this lane's next look) and
THE TOP IS ONLY RESOURCES' two 'a road fight opened through the map's own door' (the same on main's files: the fight never opens).

## 6. EYES ON UI's LAST BUILDS (UI SEVEN's NEXT (3))

EYES FOUR and FIVE saw 12/2r (the round's marks), 12/2t (the bag and the man) and 12/4zzb (his weight) working, by eye. 12/4zr: the padlock
recorded on the fortress plates (MAP_DREW.locks); the held finger on a fortress at the map's own zoom was not walked by eye; the gate THE
BIG HOUSES SAY THEIR PRICE holds it (B3). 12/2s (one grow) not named by EYES; its gate stands. Nothing routed to this lane in rows 868 to 875.

## 7. NAMED FOR OTHERS (measured on the way, not this lane's)

- THE TOWN AT REST runs 10 frames a second on the slowed phone (its own picture and its people, a second of every 1.5 s) -> RUN TWO /
  PLUMBER (the frame walk).
- THE MAP AT REST commits for about half of every second at 4x (Commit 1.3 to 1.6 s of 3 s on the main thread, nothing drawn) -> PLUMBER.
- THE BOARD'S PLANNER right after a town opens: planSlice 860 ms of 2.5 s on the slowed phone (slices/bohemia_job_danger.js) -> JOBS.
- THE PHONE'S TICK IN A TOWN asks the map's state (P.state, the round's reading inside it) three times a tick (whichScreen, paintHome,
  stripPaint): about 60 ms of 5.4 s at 4x. Small; this lane's next if nothing bigger is found.
- THE TOP BAR'S PAINT (slices/bohemia_ui_materials.js tbPaint, every 500 ms) took one 148 ms task at 4x during an open over Caravans: once,
  not measured again; this lane's to look at.
- THE FIGHT under the card still draws (FIGHT SCREEN's; whether a fight pauses under the settings is a gameplay call, not made here).

[bb Battle Brothers: Escape opens the menu and the world map stops under it; ours keeps the last picture, dimmed, and spends nothing on it]
[analog horror: a VHS paused on a frame, the tracking line still, the menu laid over it on cardboard]
