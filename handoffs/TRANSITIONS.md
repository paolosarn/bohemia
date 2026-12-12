# TRANSITIONS -- the handoff block (written only by the TRANSITIONS lane, newest first). VAMILY rule 609, ask row 1063.
# SPELLED WITH LETTERS (a digit in a lane name breaks the fleet's lane-head regexes); the chat answers to 'transitions 1'.
# On VAMILY: pull main, re-read CLAUDE.md and the VAMILY front page (rules 609, 597(f), 607, 556, 565, 441, 448, 420), then continue
# from the newest block below. THE ENGINE is slices/bohemia_phone_pop.js; the record records/BOHEMIA_TRANSITIONS_ONE_EVERY_SCREEN_POPS_OUT_OF_THE_PHONE_12_12_26.md.

TRANSITIONS ONE (transitions-one-01gkdyut, session_01GKDyutRuHqvLNvf7cbf9Nd): 12/12 LATEST -- [phone pop] BUILT, NOT YET SEEN BY HIM (BUILD 12/12g - EVERY SCREEN POPS OUT OF THE PHONE). VOTE transitions-one-the-pop-12-12 (A the quiet band, worn; B clean; C the tape rolls harder).
RESEARCH FIRST (rule 556): 55cf221e9, before any build commit.
MEASURED BEFORE (the demo, 390 x 844, a fresh game): every screen door 556 to 1,102 ms (the town 1,102 with its 739 ms drawing, LEAVE
  764 to 826, the camp 808, the settings 651 in and 618 out, the crew screen 556), three engines (MOTION's grow/shrink/realMorph, the
  pop-up layer, the crew door's own fold) and four different starting places.
WHAT IS LIVE:
- THE ONE ENGINE slices/bohemia_phone_pop.js (window.BohemiaPop, one copy in the top page, every frame shares it; loaded in the alpha's
  head before bohemia_motion.js, the demo carries it by src): open({id, el, ready, picture, label}) / close({id, el, keep|held, box,
  picture, remove}) / tape({id}). The screen itself moves (transform + opacity, one Web Animation: the compositor's) from the phone's
  glass (#bohphone .scr; a phone stepped off the glass uses its own spot; no phone: its corner) to its place: it WAKES in the glass first
  (a 45 ms hold, the anticipation; the frame that lays the screen's own layer falls there), springs out by EVEN SHARES OF THE GLASS (a
  full-glass sheet never jumps a third of the glass in one frame), 2% overshoot and settle; closing goes back by even shares, fading its
  last third. Lands on the music's SIXTEENTH (BOHEMIA_BEAT; 125 ms at 120 BPM) at
  least 160 ms (open) / 140 ms (close) after, never past 450 ms; a screen whose own first frame came late is shortened on that first
  frame to still land by 450 (row.fitted). THE TAPE: the glass ticks (one white line, two frames) where it starts and lands; one quiet
  tracking band rolls through the screen: a carrier with no height makes the screen's move and the band rolls inside it, both on the
  compositor (measured: a full-screen see-through wrapper cost a 67 ms frame, an ADDED roll spiked 50 to 83 ms; this one costs what no
  move at all costs, 33 ms median opening a building's sheet here). A screen not drawn yet (the town, the camp, the end screen) pops as a
  TAPE PLATE (the map's picture of the place, graded, scan lines, '> PLAY <NAME>' in the tape's letters) and the real screen locks in
  under it the moment it is drawn (row.waitedReady: the screen's own, apart from the pop). THE FIGHT'S END (no tap to answer) WAITS FIRST:
  the fight's board stays on the glass until the loot page is drawn, then the real loot screen pops out of the phone (open's waitFirst).
  A FINGER HOLDS IT: a tap mid-pop lands on what is drawn under it; a screen coming in holds its pose until the tap is through (its click,
  or 60 ms after the lift where the page swallows the click), then lands; going away takes no finger. LESS (reduced motion): a fade in place, no band. THE TAKES (VOTE card below):
  BohemiaPop.take('A'|'B'|'C'), localStorage bohemia.pop.take; A worn. window.__POP_OFF: the old moves (the planted fail).
- THE DOORS, routed in MOTION's file (marked __EVERY_SCREEN_POPS_OUT_OF_THE_PHONE__ in slices/bohemia_motion.js): popOr for the town,
  the camp and the crew screen (were grow); LEAVE (was shrink: now the place's picture back into the phone, the town closed in the
  same task); realMorph hands POP_SCREENS (settings, a building's sheet = the shops, the hire hall, the board, the doctor..., the end
  screen) to popReal; the crew door's DONE (engine/bohemia_crew_door.js close(), marked) closes through the engine, its six-hold fold only
  when the engine is absent. THE FIGHT keeps its zoom down into the ground (his 11/4 'I low-key just wanna see it zoom in', rule 420(b);
  609 is 'when in doubt'): the door carries the engine's tape (the glass ticks, one band down the glass), its end screen pops out of the
  phone and LEAVE puts it back. Pieces inside a screen (a weapon card, a page turned in a sheet, the man strip, a bought item, a job
  taken, the abilities' fold) are MOTION's piece motion as before: not moves between screens.
MEASURED AFTER (on the glass by the animation's own clock, this box at full speed, upright and sideways): the settings 222 to 322 in,
  173 to 278 out; the crew screen 232 to 303 in, 197 to 285 out; a building's sheet (the hall) 325 to 357 in, 189 to 221 out; LEAVE
  262 to 365 (the map's own redraw 104 ms before its first frame counted in it); the town in 220 to 290 (then its own drawing 537 to
  1,136); the camp 296 to 448 (then its drawing 334 to 464); the fight's end screen 357 to 450 in (then its page 1,249 to 2,007) and
  357 out (it was 1,466 the old way; 202 of the 357 is LEAVE's own work before the first frame). After the second pass the end
  screen waits on the board for its page (309 ms here), then pops 282 ms; LEAVE 266 ms.
FRAMES OF EVERY MOVE (rule 565, phone upright, slowed 16x for the camera only): records/transitions_one_12_12/*.jpg (settings, crew,
  a building's sheet, LEAVE, the town, the camp), shot by tools/bohemia_transitions_one_frames.js [--wide] [--slow k] [--take X].
GATES: EVERY SCREEN POPS OUT OF THE PHONE (new, registered, gates/every_screen_pops_out_of_the_phone_gate.js, --plant): 21/0 with both
  planted fails caught, upright and sideways. RE-AIMED to rule 609 (their screen legs read the engine's rows; pieces untouched), each
  marked RE-AIMED 12/12: THE UI MORPHS (was red on main, ask row 681), THE UI MORPHS EVERYWHERE (+ its recorder
  tools/bohemia_motion_three_every_change.js), ONE DOOR ONE GROW, THE SETTINGS CARD OPENS IN ONE PAINT, THE PHONE IS THE DOOR.
  After the re-aim, on the rebased tree: THE PHONE IS THE DOOR 17/0 (L2 now the median of six opens each way: one open's worst
  frame swings 17 to 67 ms here whatever moves the sheet); ONE DOOR ONE GROW 10/0; THE SETTINGS CARD OPENS IN ONE PAINT 31/0; THE UI
  MORPHS EVERYWHERE 18/1, its one red 'a page turned on the board: not pressed' is a fresh crew's board offering no job ('Come back when
  people know your name', the same with the engine off: content, not motion); THE UI MORPHS 39/11, all eleven not this lane's: the old
  phone #cityfeed is 0 x 0 now (its fold into the corner, its return, its fold into the fight's abilities and back: 8 legs, MOTION's,
  the old phone UI TWO replaced), breaking camp (filed, ask row 681, red on main before this build) and M5 the same empty board.
  DEMO BUILD 25/0, PAGES PUBLISH 31/0, HANDOFF 10/0, THE VOTE TAB SHOWS ONLY HIS LOOKS AND SOUNDS 15/1: its one red is NOT this lane's,
  named for UI SIXTEEN: its 12/12e changed slices/bohemia_ui_standard.css under UI FIFTEEN's card ui-fifteen-all-the-ui-is-a-tape-12-8
  without --snap or --retire (red on main before this push).
NOT DONE, SAID PLAINLY:
- The pop-up layer's CARDS (slices/bohemia_ui_nothing_pops.js: the road card, the meet card, the day card, notes, the arrival card)
  already come out of the phone in 250 / 167 ms on held poses; they are cards over a screen, not screens, and still move by that layer,
  without the engine's tape. Next: hand its 'phone' rows to BohemiaPop so every card wears the same pop and band (one engine for all).
- The way INTO a fight is still the zoom (his ruling); its length is the dive's, not measured against the half second here.
- A screen's own first frame on a slow phone: on this box 100 to 290 ms of a door's own work comes before the pop's first frame (LEAVE's
  map redraw, the camp's page, the fight's end). The pop shortens itself to land by 450 ms when there is room; past that the owner's
  work is the owner's (PLUMBER / the screen's lane). Measured at full speed only; the 4x phone profile not run this round.
NEXT for the heir, in order: (1) his verdict on the VOTE card (A/B/C), wear it; (2) the pop-up layer's phone rows through the engine;
  (3) the 4x phone profile through the new gate, and the doors whose own first frame is slow named to their owners with numbers.
[bb Battle Brothers: the town is a fade and a painted window; the move is never a wait, a hundred visits never feel like a hundred]
[analog horror: the tape loses its tracking for a quarter second every time the picture changes, and finds it again]
