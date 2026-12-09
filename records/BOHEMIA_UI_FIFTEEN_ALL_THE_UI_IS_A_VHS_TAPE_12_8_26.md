# UI FIFTEEN: ALL THE UI IS A VHS TAPE (VAMILY rule 597 with (f), ask rows 1037 and 1041)
# Research first (rule 556): written and committed BEFORE the first build commit, which cites it.

## 0. HIS WORDS
- 12/7, his screenshot of the top bar (records/paolo_screens/BOHEMIA_PAOLO_THE_TOP_BAR_IS_A_VHS_TAPE_12_7_26.png): 'Make the top of the
  UI, fuck around, make it look like it's some VHS recording bullshit, bro. Honestly I'm tired of it looking uninspiring, like on some
  bullshit cowboy shit... you can edit them or filter them, color or whatever... research if you need.'
- 12/8: 'And btw I don't just want the top bar VHS style, I want ALL the UI VHS style, so do your research, don't disappoint me.'
- UI FOURTEEN (the top bar only) was opened and stopped minutes later: it pushed nothing (main ebfbff3ff carries no UI FOURTEEN commit).

## 1. WHAT A HOME CAMERA AND A VCR PUT ON THE SCREEN (cited; gathered from search extracts, page fetches were blocked this round)
THE LETTERS ARE A CHIP'S, ON A 12 BY 18 CELL. Every OSD chip found uses the same 12 x 18 dot cell: NEC uPD6464A/6465 (the VCR's tape
counter and program screens: 12 lines x 24 columns, cells with no gap between them, WHITE characters only, a per-character blink at an
even 1:1, the background TRANSPARENT, a BLACK OUTLINE, white-with-black or solid black, and its own blue, black, green or white screen
when no video comes in; https://renesas.com/eu/en/document/dst/upd6464a6465-data-sheet, https://renesas.com/en/document/apn/upd6464-6465-screen-character-display);
NEC uPD6461/6462 for camcorders (8 character colours, a black or white RIM switched on and off; https://datasheetq.com/pdf-view/UPD6461GS-NEC.pdf);
Sanyo LC74781 (12 x 24 at 12 x 18, separate character and BORDER signals; https://manualmachine.com/sanyo/lc74781m/8584153-specifications);
Mitsubishi M35055 (12 x 18, 256 characters, reversed characters, 'border size' blanking; https://manualmachine.com/mitsubishi/m35055xxxfp/4227749-datasheet);
Maxim MAX7456 (12 x 18, 30 columns x 13 rows NTSC, each pixel black, white or see-through, so the outline is drawn into the letter;
https://www.analog.com/en/resources/design-notes/generating-custom-characters-and-graphics-by-using-the-max7456s-memory-and-ev-kit-file-formats.html).
SO: a monospaced block letter, about 24 to 30 across a picture, WHITE WITH A HARD BLACK EDGE (or on a solid box), a blink at half on, half off.
Our NUMBER face (BohemiaROM) is already a character-cell face; what it lacked is the chip's edge, its white, and the colour riding late.

WHAT THE DECK SHOWED: DISPLAY gives the status, the channel, the TIME COUNTER, the date, the time and the TAPE SPEED (RCA VR677HF,
https://www.manualslib.com/manual/313476/Rca-Vr677hf.html?page=25); the mode mark sits TOP LEFT for about three seconds and the speed for
three seconds after REC starts (Sanyo VHR-M340, https://www.manualslib.com/manual/317795/Sanyo-Vhr-M340.html?page=15); the marks PLAY,
REW, FF, EJECT and 'REC SP' (Aiwa HV-MX100U, https://www.manualslib.com/manual/3669/Aiwa-Hv-Mx100u.html?page=25); the menus PROGRAM /
CLOCK SET / VCR SET UP / TUNER SET UP (JVC HR-S5800U, https://manualslib.fr/manual/835559/Jvc-Hr-S5800U.html?page=24); a tracking meter
while TRACKING is pressed (Sony SLV-N51) and NOISE BARS when the auto tracking fails (JVC HR-S6855EK,
https://www.manualslib.com/manual/645810/Jvc-Hr-S6855ek.html?page=32); SP about 2 hours on a T-120, LP 4, SLP/EP 6 at a third of SP's speed
and the worst picture (https://www.techwalla.com/articles/what-is-sp-lp-and-slp). THE BLUE BACK: a blue screen that 'eliminates monitor
noise and mutes sound' on a blank tape or a dead channel (Sharp VC-H680X, https://www.manualslib.com/manual/855076/Sharp-Vc-H680x.html?page=22)
and 'cannot be recorded on a tape'; SMPTE's 75 percent blue is about #0000BF (https://en.wikipedia.org/wiki/Color_bars). THE BLINKING
12:00 of a clock nobody set (https://en.wikipedia.org/wiki/Blinking_twelve_problem).
WHAT THE CAMERA SHOWED IN ITS VIEWFINDER: REC while recording, PAUSE in a record pause (RCA PRO809), STBY (Sony Video8), TAPE at five
minutes left and TAPE END, a battery warning (RCA PRO807); ONLY THE DATE IS BURNED INTO THE TAPE, the rest is the viewfinder's own
(RCA PRO942, https://www.manualsdir.com/manuals/196882/rca-pro942.html?page=32); the date as 'JAN. 1 1995' or '1/1/1996', its unset fields
flashing (GE CG740, RCA CC4352); a missing date is '-- -- --' (Sony, https://helpguide.sony.net/cam/1710/v1/en/contents/TP0001492390.html).
No standard corner exists for REC and the date (no source states one); a modern recreation puts a red dot and REC top left blinking
half a second on and half off, SP and the battery top right, thin CORNER BRACKETS, the counter over the date at the foot
(https://www.tella.com/skills/camcorder-hud). Broadcast kept text inside the 80 percent title-safe area (SMPTE RP 27.3).

## 2. WHAT THE TAPE DOES TO A PICTURE, AND WHY (cited)
- COLOUR IS A SIXTH TO AN EIGHTH AS SHARP AS LIGHT: about 3 MHz of luma, about 300 kHz of colour, 240 lines across against 30 to 40
  for colour (https://en.wikipedia.org/wiki/VHS, https://en.wikipedia.org/wiki/Television_lines). So colour smears sideways.
- COLOUR LANDS LATE: a chroma-to-luma delay of 300 ns is plainly visible (https://www.analog.com/en/design-notes/visual-impact-of-video-parameters-in-video-systemspart-2.html);
  one capture measured about 4 pixels, different from tape to tape (https://forum.videohelp.com/showthread.php?p=2761582).
- THE HEAD-SWITCHING BAND: the drum hands from one head to the other just before vertical sync, so the BOTTOM FEW LINES tear
  (https://avartifactatlas.com/artifacts/head_switching_noise.html); a deck is set for about the bottom three, normally hidden by overscan.
- TRACKING: the heads miss the tracks and horizontal noise bands appear, moved up and down by TRACKING (https://www.avartifactatlas.com/artifacts/tracking_error.html).
- DROPOUT: 'a white spot or streak' where the oxide is gone (https://www.avartifactatlas.com/artifacts/video_dropout.html).
- TIME-BASE ERROR: tape tension and capstan speed bend the top or the foot of the picture, the line wobbles (https://www.avartifactatlas.com/artifacts/time_base_error.html).
- ROLL: vertical sync lost, the picture slides (http://www.avartifactatlas.com/artifacts/sync_loss.html).
- THE GRADE: whites at 80 to 90, blacks lifted to about 10 (https://www.premiumbeat.com/blog/create-vhs-look-premiere-pro); 'a small
  horizontal shift suggests colour bleed; a large split looks like 3-D glasses' (https://blog.evoto.ai/realistic-vhs-photo-effect/).

## 3. HOW ANALOG HORROR USES THE TAPE (the genre's craft; no work named, rule 9/20: a genre, never a new reference)
- It does not use analog gear, it RE-CREATES it (https://info.umkc.edu/sosland_journal/wp-content/uploads/2023/08/Long_AnalysisOfAnalogHorror.pdf).
- The trusted formats (the news, the instructional tape, the emergency card) are 'built to feel safe' and are turned (https://filmdaft.com/what-is-analog-horror-definition-history-examples/);
  'the voice is calm. Official. Confident. And then it tells you something horrifying.'
- The dread is carried by ON-SCREEN TEXT (https://unca-urcap.org/static/journal_spring_2023/Serdula_2023Journal_FINAL.pdf); the calm is kept
  longer than feels reasonable; the abnormal is made institutional (a craft tool, https://thestoryshack.com/tools/analog-horror-broadcast-generator/).
- The pleasant slate over the terrible picture; the work ends at the worst moment (https://www.videomaker.com/how-to/directing/film-history/everything-there-is-to-know-about-the-analog-horror-genre/).
- The machine's own WRONG STATES are already in the hardware: the dashed missing date, the blinking 12:00, the counter that stops on a
  blank stretch, the blue screen that cannot be recorded (section 1).
- OUR FIT (DIRECTION's bible, records/BOHEMIA_ANALOG_HORROR_BIBLE_9_20_26.md): rule 5, THE DEAD INSTITUTION'S TYPE (ROM cells, too
  calm, alarm words in the same register as timetable words) IS the OSD; rule 3, THE LONG HOLD (nothing animates that does not have
  to); rule 8, DIEGETIC OR DEAD (static and tape damage only inside screens; nothing on the lens; zero full-frame overlays); rule 10,
  GRIME IS BAKED, NEVER SHADED (no runtime post-process on world pixels). The game's title and loading screen already live here
  (slices/bohemia_ui_crashbox.js: CAM 22, REC, APRON . GATE C, NO SIGNAL): the rest of the UI joins them.

## 4. READABLE IN THE SUN AND 60 ON A PHONE (cited)
- Text over a busy picture: 'prominent outlines and shadows' or a plain contrasting plate (https://gameaccessibilityguidelines.com/?p=3348);
  4.5:1 for body text (https://unity.com/blog/video-game-accessibility-basics).
- A repeated pattern over 40 percent of the screen is a known trigger (https://gameaccessibilityguidelines.com/avoid-flickering-images-and-repetitive-patterns/):
  the scan lines are faint and only on the UI's own surfaces, never full screen.
- No more than three flashes a second (WCAG 2.3.1, https://www.w3.org/WAI/WCAG22/Understanding/three-flashes-or-below-threshold.html);
  a player control over anything that blinks or moves (Xbox XAG 117); reduced motion honoured (MDN prefers-reduced-motion).
- Big games ship the effect as a switch (film grain and chromatic aberration on/off, a grain slider).
- 16.7 ms a frame; only TRANSFORM and OPACITY run on the compositor alone; every layer costs memory; will-change is a last resort
  (https://web.dev/articles/stick-to-compositor-only-properties-and-manage-layer-count). An animated blur is re-blurred every frame (to
  about 90 ms; https://developer.chrome.com/blog/animated-blur/); backdrop-filter took a GPU from 2 ms to 24 ms scrolling
  (https://bugzilla.mozilla.org/show_bug.cgi?id=1732817); feTurbulence over a wide area is 'a no-go' on iOS. The cheap way: static
  gradients and baked textures, moved only by transform in steps().

## 5. THE FINDING THAT PROVES US WRONG
We wrote 'one shared overlay' into the job. The research and our own bible both say the opposite of a full-screen layer: the real
OSD was laid over the picture, not into it, and only the date was ever burned in; a full-screen pattern is an accessibility trigger;
a full-frame overlay breaks DIEGETIC OR DEAD. So 'one shared overlay' is built as ONE SHARED SET OF SURFACES: one token per surface in
THE STANDARD, worn by every board, key, plate and pocket through the kit, never a sheet over the glass.

## 6. WHAT WE HAVE, MEASURED BEFORE (main ebfbff3ff, the demo walked at a phone upright 390 x 844; pictures in records/target/ui15_vhs_12_8/before_*)
- THE TOP BAR (his picture, and ours): a board of rendered cardboard and stone, a tray of dark glass, warm cream and gold numbers
  (#ffd98a) with a one-pixel shadow under them, the pack's props in full colour, a sun dial and DAY n over the hour. Nothing in it
  says tape, camera or analog horror (rule 597(a)).
- EVERY OTHER SCREEN wears THE KIT (slices/bohemia_ui_materials.js KIT_RULES): nine-slice pictures rendered in Blender of tin
  (what you press), corrugated board (bars, sheets, the crew card, the settings), thermal receipt (printed rows), cracked glass,
  pockets pressed into a tin tray. 41 rules dress the fight's bar, the map's bar and pad, the town's sheet and its keys and
  shelves, the crew screen's card, line, bag and perk tags, the phone's held jobs, the settings card, the notes, and THE
  STANDARD's own .u- pieces. That kit IS the 'cowboy' look he named: wood, tin, cardboard, paper.
- THE TITLE AND THE LOADING SCREEN already speak the camera's language (slices/bohemia_ui_crashbox.js): CAM 22, REC, APRON .
  GATE C, a clock in the corner, NO SIGNAL, the feed's tear. It is the one screen of ours that is already a tape, and the rest of
  the UI did not follow it. Measured: the title's letters are the game's ROM face, white, on the feed.
- THE STANDARD (slices/bohemia_ui_standard.css) is linked by four pages (the town, the crew screen, the fight, its own page); the
  map, the shell (the phone, the settings, the title) did not link it.

## 7. THE COOKED DESIGN: WHAT HE SEES, SECOND BY SECOND
THE ONE IDEA: THE INTERFACE IS THE TAPE, THE WORLD IS THE EYE. Every surface he presses or reads is the camera's own screen; the
map, the fight's ground and the people are never taped (DIRECTION's bible rule 8, DIEGETIC OR DEAD, and rule 10, GRIME IS
BAKED: the tape is drawn as the UI's own surfaces and letters, never a filter over the world).
- THE LETTERS. Every number and light word on a dark surface is the camera's white (#f4f3ec) with a one-pixel black edge on four
  sides and the colour a pixel late: a red ghost two pixels right, a cyan one two pixels left, a third as strong as the letter.
  Our ROM face is already a character-cell face; the chip's look is its edge and its ghost, not a new font. Dark letters on a
  light key keep their ink and get a faint ghost of their own.
- THE SURFACES. The kit's pictures are gone from every screen at once; each kit piece now draws from one token in THE STANDARD:
  a board is the tape's black (lifted, a hair cold, #0f1013 to #1a1b20) with scan lines every third pixel, the head-switching
  band torn along its foot (4 px of broken white dashes) and the viewfinder's four corner marks; what you press is the OSD's
  inverted bar (bone white, black letters, a red fringe off its right edge and a cyan one off its left, scan lines faint); the
  one thing to do is the amber bar; the quiet key is a dark key with a thin white frame; a printed row is a cool white plate; a
  pocket is a black pit with a hairline. THE LIGHT STAYS WHERE IT WAS: a light key stays light with dark letters, a dark board
  stays dark with light letters, so every word reads in the sun exactly as before and no box changes size.
- THE TOP BAR. The six counts and FOLLOWERS in the camera's white with the edge; the pack's props graded like a worn tape (the
  colour pulled down to 70 percent, a red fringe off the right edge, a cyan off the left); the clock is the camcorder's stamp:
  DAY n small over the hour, and before DAY the deck's mark: a red REC lamp while the clock runs, two white PAUSE bars while it
  stands still (the speed pad at 0): a mark that also tells him something true. A count running out stands on a red plate in
  white letters, louder than anything else on the tape (the stock warnings stay loud, rule 597(c)).
- THE MOVING PARTS, rare and short (the bible's rule 3, THE LONG HOLD): a count that changes tears for 0.42 s (a jump right,
  the colour split wide, back on its line); every 9 to 16 seconds a tracking line rolls down the bar in 0.9 s and the picture
  sits a pixel off its line while it passes. Both are transform and opacity only (the compositor carries them, nothing is
  repainted per frame); both stop with MOTION: LESS in the settings and with the phone's own reduce-motion.
- THE TAKES (rule 580): A THE CAMCORDER (live): the tape's black, white letters, the red REC. B THE VCR MENU: the deck's blue
  screen with nothing in it, white letters, amber for what is picked. C A COPY OF A COPY: the colour washed green and magenta,
  scan lines heavier, the ghost wide. One attribute on the page (data-tape) swaps the tokens; the VOTE card shows all three on
  the game's own screens.

## 8. THE TEN RULES OF THE LOOK (from sections 1 to 5, the way every screen is held to them)
1. THE LETTER: white, a hard one-pixel black edge on four sides, the colour a pixel late (red right, cyan left, a third as strong).
2. THE LIGHT STAYS WHERE IT WAS: light keys keep dark letters, dark boards keep light letters; no word and no box changes size.
3. THE TAPE IS ON THE UI, NEVER ON THE WORLD: surfaces and letters only; no full-screen layer, no filter on the map, the ground or a body.
4. SCAN LINES ARE FAINT: one dark line every third pixel, a quarter strong on black, a twelfth on a light key.
5. EVERY BOARD IS A PICTURE: the head-switching band at its foot, the viewfinder's corners on a big one.
6. EVERY KEY IS THE OSD'S INVERTED BAR: bone white, black letters, colour bleeding off its sides; the one thing to do is amber.
7. A WARNING IS LOUDER THAN THE TAPE: white letters on a red plate, never only a red word.
8. THE DECK'S MARK TELLS THE TRUTH: REC while the clock runs, PAUSE while it stands.
9. RARE AND SHORT: a tear only when a number changes (0.42 s), a tracking line every 9 to 16 s (0.9 s); transform and opacity only;
   nothing blinks faster than once a second; MOTION: LESS and reduce-motion stop all of it.
10. TEAR THE PICTURE, NEVER THE INFORMATION: a number torn by its change is back on its line inside half a second and readable throughout.

## 9. ROUTED
- UI FIFTEEN (this lane): builds it (THE STANDARD's tape section, the kit's surfaces on its tokens, the top bar, the phone, the town,
  the shops, the crew screen, the fight's keys, the settings, the map's labels), the gate, the VOTE card with the three takes.
- ECONOMY / COOK (rule 592, the bigger battery icons, OWED): room is left: the batteries' picture box keeps its size and wears --u-grade.
- DIRECTION: the bible's rule 8 reads 'static and tape damage only inside screens': this lane's reading (the UI is the camera's own
  screen; the world is never taped) is written here for DIRECTION to confirm or correct.

## 10. WHAT WAS BUILT (BUILD 12/8b, ALL THE UI IS A VHS TAPE; 00f5c1778), AND WHERE THE CAUSE LIVED (rule 495(e))
THE CAUSE: every screen's surfaces came from ONE function, kit() in slices/bohemia_ui_materials.js, which laid rendered nine-slice
pictures of tin, cardboard, receipt and glass (the 'cowboy' look); plus each screen's own palette (--bg, --plate, --ink, --line), all
warm browns. So the fix lives in those two places, never per screen by hand:
- THE STANDARD (slices/bohemia_ui_standard.css) gained THE TAPE: the letter (--u-osd #f4f3ec, --u-osd-edge a one-pixel black edge on
  four sides, --u-osd-ghost red two pixels right and cyan two left, a third strong), the lines (--u-scan, one dark line every third
  pixel), the head-switching band (--u-band, 4 px of broken dashes at a board's foot), the viewfinder's corners (--u-corners), the
  colour bleeding off a key's sides (--u-fringe), the icon grade (--u-grade), and ONE TOKEN PER SURFACE (--u-tape-board, -key, -go,
  -dim, -plate, -pocket, -pocket-full, -tray, -glass, -warnplate); the pieces (.u-osd, .u-mark-rec, .u-mark-pause, .u-grade, .u-tear,
  .u-track, .u-wob, .u-warn) and the standard's own .u- pieces on the tape; the takes (:root[data-tape="vcr"], ="dub").
- THE KIT (kit(), TAPE_OF): every piece KIT_RULES names (41 rules over the fight, the map's bar and pad, the town's sheet and keys and
  shelves, the crew screen, the phone's held jobs, the settings, the notes, the start screen and the .u- pieces) now draws its
  background and edge from its tape token; KIT_INK and KIT_LIGHT are the camera's ink and white; the material variables (--bm-receipt,
  --bm-cardboard, --bm-glass and their --mat- and --set- twins) are tape pictures; every page the kit is on links THE STANDARD
  (wearStandard: the map and the shell did not); localStorage 'bohemia.tape' picks a take (tapeTake). The nine-slice table (KIT) and the
  rendered party plate went with it (no dead code).
- THE TOP BAR (TOPBAR_CSS, hudParts): every count the camera's white with its edge and ghost; the props graded; the clock the
  camcorder's stamp with the deck's mark before DAY (a steady red REC lamp while the clock runs, two white PAUSE bars while it stands:
  tapeMark reads the map's own speed); a count running out on the red warning plate in white; a count that changes tears once (0.42 s);
  a tracking line rolls down the bar every 9 to 16 s for 0.9 s with the pane a pixel off its line (tapeRoll; skipped under MOTION:
  LESS, the shell's #bohmotion, reduce-motion, a hidden page).
- THE SCREENS' OWN PALETTES point at the tape (the town BOHEMIA_SETTLEMENT_SCREEN.html, the crew screen BOHEMIA_ROSTER_SCREEN.html, the
  fight BOHEMIA_FIGHT.html: --bg, --plate, --plate2, --ink, --dim, --line, each with its old colour as the fallback); the town's sheet
  and shop strip on the tape's black; the crew screen's perk tree a printed plate (.ptree); a man's card (CARD_BG) the tape's picture;
  the item pockets (bohemia_ui_three_items.js) the tape's pit, their quality frames kept; the phone's picture with the lines and its
  words with the colour ghost, its app keys graded (bohemia_phone.js); the picked UI size and the lit bars the amber bar
  (bohemia_ui_no_scroll.js, bohemia_settings.js); the map's place labels on the tape's black with the colour a pixel late and a party's
  plate the tape's light plate (BOHEMIA_CITY_WORLD.html, partyPlate).
- NOT CHANGED, SAID PLAINLY: THE TITLE AND THE LOADING SCREEN were already the tape (CAM 22, REC, NO SIGNAL, the feed's tear:
  slices/bohemia_ui_crashbox.js) and are left as they are, his font with them (rules 127(b), 130(b)). THE FIGHT'S own camera frame (REC,
  D1 and the running time, the corner marks over the lineup) was already there; its keys and bars wear the kit, so the tape. The world
  (the map, the town picture, the fight's ground, every body) is never taped (DIRECTION's bible rule 8). The bigger battery icons of
  rule 592 are OWED: the batteries' picture keeps its box and wears the grade, so the icons drop in.
- THE VOTE CARD (rule 580): ui-fifteen-all-the-ui-is-a-tape-12-8, the three takes on the game's own screens
  (records/target/ui15_vhs_12_8/THE_TAPE_THREE_TAKES.webp): A THE CAMCORDER (live), B THE VCR'S BLUE MENU, C A COPY OF A COPY.
- BEFORE AND AFTER, the game's own screens walked by tools/bohemia_ui_lead_walk.js (main ebfbff3ff, then this build), at a phone upright,
  on its side and a laptop: records/target/ui15_vhs_12_8/BEFORE_AFTER_PHONE.webp, BEFORE_AFTER_SIDE.webp, BEFORE_AFTER_LAPTOP.webp
  (the first town, the stall, the smith, the board, the crew screen, the settings, the map, the phone).

## 11. THE GATE AND THE CHECKS (rule 13)
- NEW: gates/all_the_ui_is_a_tape_gate.js (ALL THE UI IS A TAPE, in the suite). T1 to T4 on disk (planted: the tape on the body);
  R1 to R8 on the real glass at a phone upright, on its side and a laptop (planted: a count with no ghost, a rendered picture back on the
  sheet).
- RETIRED: THE UI BELONGS TO THE WORLD (it asserted the rendered kit that rule 597(f) replaced; STALE on the quarantine since 11/10) to
  graveyard/the_ui_belongs_to_the_world_retired_12_8_26/ with graveyard/POSTMORTEM_THE_UI_BELONGS_TO_THE_WORLD_RETIRED_12_8_26.txt; its
  two standing legs (no box grows, every word 4.5 to 1 in the sun) ride in ALL THE UI IS A TAPE as R5 and R4. The red debt 362/294 to
  361/293.
- RE-AIMED (rule 495(a), to the newer rule): SETTINGS IN OUR MATERIALS, two legs: the card is drawn from the tape (its lines, never a
  flat fill), and a key casts no SOFT shadow (the tape's hard edges carry no blur).
- RED ON UNTOUCHED MAIN (the sparse worktree at 7fb018f03), NOT MINE, NAMED: THE STANDARD R4 (the sheet's off-scale words, the same
  220/22 and 173/154 on main), THE PHONE (RELOAD is big: 32x50 on main the same), SETTINGS IN OUR MATERIALS' six others (the gear's
  card list, the label in the sun 2.99 on main, the sliders, BRIGHT x3), THE TOP IS ONLY RESOURCES' road fight, A SUPPLY LANDS ON THE BAR
  B2 (red on main, green on mine), THE DAYS ONCE (AUTO 19x20), TOP BAR (three, BohemiaMoneyWords not defined).
