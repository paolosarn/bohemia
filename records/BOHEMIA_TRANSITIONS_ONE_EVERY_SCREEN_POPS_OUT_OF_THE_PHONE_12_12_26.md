# TRANSITIONS ONE -- EVERY SCREEN POPS OUT OF THE PHONE (12/12/26)

VAMILY rule 609, ask row 1063. Research first (rule 556), written before the first build commit.

PAOLO 12/12, his long 'full suite' message: 'when you're doing transitions in and out of one thing to another, when in doubt, you
can always start the transition from the phone screen and pop it out.'
Rule 609(a): one small engine; every screen opens out of the cracked iPhone and closes back into it, on the beat, under half a
second, a quiet VHS tracking roll, never blocking a tap.
It is the third time he has said a version of this: rule 324 (11/2, 'all your pop-ups have to transition'), rule 448 (11/14, 'when
in doubt... just do it from where the phone screen would be at all times'), and now 609, which adds the clock (half a second) and
the tape.

## 1. WHAT WE HAVE, MEASURED FIRST (the demo, a fresh game, 390 x 844, this box at full speed, before any change)

| the move                     | how it moves now                                   | time measured |
|------------------------------|----------------------------------------------------|---------------|
| map -> a town                | MOTION grow: a plate of the map grows from the town's place, waits for the town | 1,102 ms (the town drawn at 739 ms) |
| a town -> map (LEAVE)        | MOTION shrink: the town's picture back to its place | 764 to 826 ms |
| make camp                    | MOTION grow from the camp button                   | 808 ms |
| settings                     | MOTION realMorph from the phone's gear              | 651 ms in, 618 ms out |
| the crew screen (stats, inventory, perks) | MOTION grow from CREW, and on DONE the door's OWN fold (engine/bohemia_crew_door.js, six holds) | 556 ms in, about 500 out |
| a building's sheet (shop, hire hall, board, doctor) | MOTION realMorph from the building tapped | 500 to 750 ms by its own rule |
| the fight's end screen       | MOTION realMorph from the phone                     | 500 to 750 ms |
| cards (road, meet, day, notes, arrival) | the house's pop-up layer (bohemia_ui_nothing_pops.js), from the phone | 250 in, 167 out |

THE FINDING THAT PROVES US WRONG: every screen door we have is between 556 and 1,102 ms, ONE AND A HALF TO TWO TIMES his half
second, and it is slow ON PURPOSE: MOTION's own rule (promise 3 in its header) lands a screen change 'on the first eighth at least
one beat after' the tap, 500 to 750 ms, and the town then waits behind a plate up to 2 s for its own drawing. Three different engines
move screens (MOTION, the pop-up layer, the crew door's own fold), each its own curve and clock, so 'every screen moves the same way'
is not true today. And they start from four different places (the town's spot on the map, the camp button, the gear, the building),
so the phone is the door only for the cards.

## 2. HOW THE BEST DO IT

BATTLE BROTHERS FIRST (rule 499(h); the campaign layer is its department): the world map to a town is a quick fade straight to the
town's painted screen; a building opens its window over that painting; closing is the same fade back. No flourish at all, and that is
the lesson: the move never costs the player time, so a hundred town visits never feel like a hundred waits. What it does not have is a
place the screens come FROM; ours do, the phone, and that is the twist.

FALLOUT 1 (the interface's department, '2050 rustic', rule 9/6): the PIP-BOY 2000 is the device the screens live in; its pages are
the device's pages. The lesson is the frame of mind: the interface is a thing he carries, not the game's menu. Our cracked iPhone
is that device, so a screen that comes OUT of it is honest: he is looking at his phone.

FINAL FANTASY X (the interface's department): the menu opens fast and lands crisp; it never makes you watch it. Nothing more of it.

THE REAL WORLD, THE PHONE IN HIS HAND:
- Apple's 'Designing Fluid Interfaces' (WWDC 2018, session 803): an app opens by zooming out of the icon he touched and closes by
  zooming back into it, so he always knows where a thing lives; the motion starts the instant the finger lands, it is
  INTERRUPTIBLE (a touch mid-flight takes over at once, never waits for the motion to end), and it runs on a spring: fast out,
  a small overshoot, settle. That is the 'physical' in a pop.
- Nielsen Norman Group, 'Executing UX Animations: Duration and Motion Characteristics' (nngroup.com/articles/animation-duration):
  most UI animation 100 to 400 ms, a modal-style change about 200 to 300 ms, exits a little shorter than entrances, never long
  enough to be a wait. Material Design's mobile guidance sits at 200 to 300 ms.
- 'Juice it or lose it' (Martin Jonasson and Petri Purho, 2012): what makes a move feel physical is not its length, it is the
  small things at its ends: an overshoot, a tiny shake on landing, a sound. Disney's squash and stretch is the same idea.

THE TAPE (rule 597(f), the analog horror law; a medium and its look, never a new reference game): when a VCR changes what it is
showing (PLAY, a cut on the tape, a channel change) the picture does not cut clean: for a beat the tracking is lost, a band of noise
rolls through the picture, the colour lands a pixel late (red and cyan fringes), then it locks. The analog horror makers use exactly
that roll as their cut between scenes, short and quiet; loud glitching is the cheap version. A home tape is 60 fields a second: the
picture moves smooth; what is analog is the noise, not choppy motion.

## 3. WHAT THAT MEANS FOR US (the cooked design)

ONE ENGINE, slices/bohemia_phone_pop.js (window.BohemiaPop, one copy in the top page shared by every frame, like MOTION's layer):
every screen door calls BohemiaPop.open or BohemiaPop.close, and nothing else moves a screen.

WHAT HE SEES, tap by tap:
1. He taps (a town on the map, a building in a town, CREW, CAMP, SETTINGS, the end of a fight). In the same frame the phone's glass
   ticks: one white tracking line across the cracked screen, gone in two frames. That says WHERE it comes from.
2. The screen comes out of the phone's glass: its first frame is exactly the glass's rectangle in his corner, and it grows to its own
   place on a fast-out curve, overshoots by two percent and settles (the spring, the physical pop). It is drawn every frame on the
   phone's compositor (transform and opacity only), never in stop-motion: at a quarter second a held-pose grid is three frames and
   reads as a cut.
3. ONE quiet tracking band rolls down through it as it grows (a soft noise bar at about a third opacity, its top edge red one way and
   cyan the other by a pixel or two), and is gone when it lands. Quiet: no flashing, no colour inversion, no shake of the world.
4. It LANDS ON THE MUSIC'S EIGHTH (120 BPM: an eighth is 250 ms): the first heard eighth at least 160 ms after the tap, never later
   than 450 ms. Under half a second every time, on the beat every time.
5. A TAP NEVER WAITS: the real screen is at its real place from the first frame, so a tap during the pop lands on it; the same tap
   finishes the pop in that frame (the stop cord) and goes through. Closing, the screen going away takes no finger; what is under it
   is live at once.
6. CLOSING goes back the way it came: it shrinks into the phone's glass on an accelerating curve, fading over its last third, the band
   rolls up through it, and the phone's glass takes the tick as it lands. A little shorter than the open (NN/g: exits shorter).
7. A SCREEN THAT IS NOT DRAWN YET (the town draws itself in about 0.7 s on this box, more on a phone): the pop does not wait for it.
   The town's picture as the map shows it pops out of the phone on the same clock and sits as the tape's picture; the real town
   locks in under it the moment it is drawn (the tape catching its tracking). The pop is under half a second; the town's own drawing
   is the town's, measured and logged apart (waitedReady), never hidden inside the pop's time.
8. REDUCED MOTION (the settings' still switch, the phone's own reduce-motion): no travel, no band; a quick fade in place.

THE ONE EXCEPTION, SAID PLAINLY: THE WAY INTO A FIGHT keeps its zoom down into the ground. That is his own ruling twice over (11/4:
'I don't want even a real loading transition between combat, I low-key just wanna see it zoom in'; rule 420(b): 'one camera coming
down into one place') and rule 448(a) keeps a screen that has its own thing in the world growing from that thing; 609 says 'when in
doubt', and for the fight there is no doubt. What changes there: the tap that starts it gets the engine's tape (the same tracking
roll over the glass, so every move in the game carries one signature), the phone still folds into his abilities, the fight's END
SCREEN pops out of the phone through the engine and LEAVE puts it back in.

WHAT GOES: MOTION's grow and shrink for the town, the camp and the crew screen; MOTION's real move for the settings, the building
sheets and the end screen (screens; the small pieces inside a screen, a weapon card or a page turned in a sheet, are not moves
between screens and keep MOTION's piece motion); the crew door's own six-hold fold. Each is replaced in the same push (rule 405(a):
the old one never plays first).

THE GATE: EVERY SCREEN POPS OUT OF THE PHONE (gates/every_screen_pops_out_of_the_phone_gate.js): every screen door in the code
calls the one engine; on the demo with real taps, every open and close of the town, the camp, the crew screen, the settings and a
building's sheet is one row of the engine's record that starts or ends at the phone's glass, takes under 500 ms, lands on the
beat's eighth, and a tap during an open lands; planted fails for a door that bypasses the engine and for a slow clock.

[bb Battle Brothers: the town is a fade and a painted window; the move is never a wait, a hundred visits never feel like a hundred]
[analog horror: the tape loses its tracking for a quarter second every time the picture changes, and finds it again]
