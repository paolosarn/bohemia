# UI LEAD -- the handoff block (written only by the UI LEAD lane, newest first). VAMILY rule 565(f): 'a UI LEAD lane (UI LEAD ONE,

*** COORDINATOR NOTE 12/6 21:00 UTC (not a lane block), FOR UI LEAD ONE: VAMILY rule 569, Paolo: 'anything the player doesn't need to know, everywhere, that's dev only knowledge, remove it' (the level-up's 'NO STARS: 2 TO 4'; the coordinator removed that one). Write it into THE STANDARD and its gate: no ranges, odds tables, formulas, internal names, rule numbers, debug or measurement notes, seeds or data keys on any screen; a player sees what he needs to decide and nothing more. Sweep the screens you hold for it. ***
# handoffs/UI_LEAD.md), opened at once on his words; every UI lane this round reads its standard as soon as it lands.'
# SPELLED WITH LETTERS (a digit in a lane name breaks the fleet's lane-head regexes); the chat answers to 'ui lead 1'.
# On VAMILY: pull main, re-read CLAUDE.md and the VAMILY front page (rules 565, 556, 542, 512, 146(e), 127(b), 495), then continue
# from the newest block below. THE STANDARD is slices/bohemia_ui_standard.css; the record records/BOHEMIA_UI_LEAD_ONE_THE_STANDARD_12_6_26.md.

UI SIXTEEN (session_01GKDyuuuHqJooniCgxnwf6p): 12/12 LATEST -- [the sweep] VAMILY rule 607. BUILDS 12/12e (THE CLOCK FITS, THE TAPE
SEE-THROUGH, THE KEYS SMALL, 11eabceb1, deployed) and 12/12f (EVERY SIZE FITS, THE TREE A SLIP, NO OLD WORDS) SHIPPED. The sweep's sample
(the town, every building, the settings; SMALL and LARGEST; upright with the island and on its side) now reads CUT 0, OFF 0, OVER 0, FAT 0. Research records/BOHEMIA_UI_SIXTEEN_THE_SWEEP_12_12_26.md (f131266d7, first), its s5 is the whole list of what
was wrong, its s6 the build. WHAT IS LIVE, each with its file:
- THE GHOST and THE KEY in THE STANDARD (slices/bohemia_ui_standard.css): --u-tape-ghost (--u-ghost-a .40, his 20 to 40), --u-tape-ghost-bar,
  --u-tape-slip, --u-tape-keyghost, --u-osd-halo, --u-key 32 / --u-key-s 26 drawn, --u-hit 44 pressed (.u-ghost, .u-key, .u-hit).
- THE KIT (slices/bohemia_ui_materials.js): TAPE_OF board_plain IS THE GHOST (every board the kit dresses except the fight's 'board');
  new kinds 'key' (my screens' keys), 'slip', 'ghostbar'. THE SWEEP'S LAYER (U16_CSS, dressU16, four-id selectors so it outranks every
  screen's own 44): the bar (tbFit, five steps, the clock never cut), the town's keys and close, the settings' keys and bars, the paper
  rows turned into slips (U16_FLIP: invert + hue-rotate 180, pictures turned back), the halo under words on the ghost, the safe areas.
- OLD WORDS OUT: the stall's and smith's how-to lines (BOHEMIA_SETTLEMENT_SCREEN.html), the calibration's words (bohemia_settings.js).
- THE SWEEP (tools/bohemia_ui_sixteen_sweep.js): his iPhone upright with the island's safe area and on its side, every UI SIZE, every screen,
  FIT = CUT / OFF+NOTCH / OVER / PHONE / FAT per frame. tools/bohemia_ui_sixteen_contact.py makes the BEFORE/AFTER sheets.
- GATE THE SWEEP (gates/ui_sixteen_sweep_gate.js, in the suite): S1 S2 on disk; R1 the clock fits (worst numbers, 5 widths + side, 4 sizes,
  planted); R2 keys drawn <= THE KEY x size and pressed by 44; R3 cut/off/over only shrink (gates/BOHEMIA_UI_SIXTEEN_RATCHET.json, +2 slack).
RE-AIMED to rule 607 (rule 495(a)): ALL THE UI IS A TAPE (R1 pane may be bare, R3's plant, R4 ink through a turned row, beside each line);
THE STANDARD (S2 the key, R4 presses = drawing + ring); SETTINGS IN OUR MATERIALS (THUMB = the press).
DONE IN 12/12f: the hall (its list MOVES by rule 558: its rows below the edge are a finger away, not cut; the sweep's first count was
wrong there and at every zoomed size, fixed), the settings in the notch at LARGEST (sized() takes the safe area), the crew screen's tree
a slip and its head, the phone's DONE and LEAVE, the board's old line.
NEXT for the heir, in order:
(1) THE PHONE'S OWN PAGES: RELATIONS' words 6.5 to 8.5 px (UI LEAD ONE's (1), still open), and the dock's PLAY/HEAL 50 tiles (the phone is
    drawn to fixed pixels: .bptwo top:116px; resize the dock as one piece, never a tile alone).
(2) The sweep reaches the camp, a road event's card, the spoils and the level-up (it does not yet: the walk's camp opens over a town
    picture, and no road event came while it walked); add them to the gate's R3 sample.
(3) The roster's own #done ink (THE ROSTER AND POSTS LOOK, on the quarantine, reads it as dark ink on a light ground).
[bb Battle Brothers: the world map's top is one thin strip of small numbers; the screens are small cells and slim keys on a parchment that lets the map be felt]
[analog horror: the camera's letters were never on a box; the picture was always behind them]
UI LEAD ONE (ui-lead-one-01gkdyut, session_01GKDyutgmjUhikeok68GW35): 12/6 LATEST -- [the standard] TWO BUILDS, BUILT, NOT YET SEEN BY HIM.
(1) BUILD 12/6zzm THE STANDARD (eb0dec9c5; research 1906fd970 before it, rule 556). VOTE ui-lead-the-standard-12-6 (STAND-IN: the
    standard's own page, slices/BOHEMIA_UI_THE_STANDARD_12_6_26.html, phone and laptop).
(2) BUILD 12/6zzzk THE TOWN SHEET (2bfc20fc8). VOTE ui-lead-the-town-sheet-12-6 (the board and the smith, before and after, phone and laptop).
WHAT IS LIVE, each with its file:
- THE STANDARD slices/bohemia_ui_standard.css: five sizes in thirds of ten (10, 13.33, 16.67, 20, 26.67: our pixel fonts sit on a
  10-pixel em, so these land whole on his 3x iPhone), x1.2 on a laptop by itself (--u-k at 1000 x 600 and up); three faces with
  one job each (LABEL capitals tracked .1em, NUMBER numbers only, SAY sentence case); a press 44, a row 52, icons 24/36, the one
  talking 56, the star 7 (the game's own 7 x 7 star, rule 146(e): a hire's class gold, a job's danger red, never skulls); the
  pieces (.u-panel, .u-head/.u-who/.u-say/.u-x, .u-label, .u-row READ flat, .u-row.u-pick PRESS a slip with its lamp, .on picked:
  the gold outline and the lamp lit, .u-btn/.u-go/.u-quiet/[disabled], .u-price/.u-short, .u-gain/.u-loss, .u-danger, .u-stars,
  .u-slot, .u-safe, .u-clear-phone with --u-phone-w/h). The kit dresses the pieces (slices/bohemia_ui_materials.js KIT_RULES).
- THE TOWN SHEET: BOHEMIA_SETTLEMENT_SCREEN.html links the standard; its base (the system typewriter gone, the head, what a person
  says, the labels, rows, the close, .slots, the board's client name and red job stars, the smith's #selljunk) and the materials'
  SETTLE_CSS (the rows, the shelf slots, the labels, the shop strip's buy keys) and the fitter's crowded step
  (bohemia_ui_no_scroll.js TOWN_CSS: one step down the scale, never a typed size) draw from it.
- GATE THE STANDARD (gates/ui_standard_gate.js, in the suite, about 1.5 min; --static under 1 s; --lower writes a count down):
  S1-S7 the file, the kit, THE DEBT ONLY SHRINKS (each screen file's typed sizes and fonts, gates/BOHEMIA_UI_STANDARD_RATCHET.json,
  1,056 in 33 files at the start), the adopted screens link it, planted; R1-R5 ON THE REAL GLASS: the bare town at 390 x 844 and
  1366 x 768, every building opened by a finger: every word in our three faces, the frame's own words on the scale, the laptop
  x1.2, each sheet's off-scale / under-floor / short-press counts only shrink (the ratchet's 'sheet', frozen at the worst of two
  runs plus three times their spread of 1), planted.
- THE WALK tools/bohemia_ui_lead_walk.js (the stranger's kit, never forked; the kit gained o.dpr): his game from the title to the
  town, every building, the crew both ways, the settings, the map, the phone, a job; a type census at every stop (rendered size,
  frame scale counted). UI_PART, UI_VP, UI_LAPTOP, UI_DPR.
NOTES WRITTEN (rule 565(c)), each with its picture in records/ui_lead_12_06/: the adopt note in UI_FOUR (UI TEN), UI_PICKER (UI
ELEVEN, UI TWELVE, CLINIC ONE), ECONOMY_TWO (ECONOMY ELEVEN), CAMP_THREE (CAMP EIGHT), FIGHT_SCREEN (FIGHT SCREEN NINE); the
measured mismatches: the hall 130 of 157 words off the scale and its BEST tabs 40 px (UI TWELVE), the stall's 9 px BUY/SELL under
the floor (ECONOMY ELEVEN), the doctor's 11 px names and prices (CLINIC.md), the pit's words (UI ELEVEN, ARENA THREE), the top bar's
6 to 7 px words (CAMP EIGHT), the crew screen's 11 and 13 px (UI TEN). The fight: NOT MEASURED (the walk's job road came back empty
twice), said so in FIGHT_SCREEN.md.
ONE RED THAT IS THIS LANE'S, NAMED (rule 13): EVERY COUNT A PICTURE H, upright: with the count pictures on, the BOARD's sheet is
  10 px taller than with them off (247 > 257; it was equal on main). Bisected: the town file's part of this build (with it put back,
  +2 from the 10 px tag lines, now fixed with --u-lh-tag 1.6); the stall's same red, the narrow strip's W2 and the buy key's cut
  label were mine too and are fixed (the rows' min height kept at 48, the strip in the NUMBER face, a key's capitals wrap). Not yet
  found: which line on the board grows; the next step is to read each board line's box with the pictures on and off.
NOT DONE, SAID PLAINLY: the title and the front are HIS and stay as they are (rules 127(b), 130(b): 'the front screen's font he
loved'). The settings card was not photographed (the walk pressed #gearbtn; settings opens from the phone's own SETTINGS app:
the walk is fixed for next round, not yet re-run). The fight was not reached.
NEXT for the heir, in order:
(0) THE BOARD'S 10 PX (above): find the line, fix it at its root, EVERY COUNT A PICTURE green.
(1) THE PHONE'S OWN PAGES (bohemia_phone.js, the top page): measured in his game, the relations page's words at 6.5 to 8.5 px (27
    under the floor), the page body .pb 7.5 px, .rel b 8.5, .rel .why/.bd 7, .gol 6.5 to 8, .po .w 7, .co .sub 7. Raise the
    READING pages to --u-t1 (10) with fallbacks (the top page does not link the standard: var(--u-t1,10px)); the fight's keys on
    the phone (.abig, .ab .sk) are FIGHT SCREEN's, leave them. Measure whether a page then scrolls inside the phone (SCROLLING IS
    ILLEGAL) before calling it done.
(2) THE SETTINGS CARD (#setcard in the alpha's shell, the phone's SETTINGS app): photograph it at both sizes and draw it from the
    standard (link the standard in the alpha's head: the shell is the demo's top page).
(3) THE HELP: find where it lives on the glass (none was met on the walk) and draw it from the standard.
(4) Walk the fight (UI_PART=fight) and write FIGHT SCREEN NINE its measured note with the picture.
(5) Make rule 565(e) whole: the gate's R legs on the crew screen, the map's top bar and the phone, once their lanes adopt.
[bb Battle Brothers: Dev Blog #74, the timber-and-metal skin, the dialogs resized so they stop scrolling]
[analog horror: one machine on every screen; the lamp beside the word still lit with nobody left to read it]
