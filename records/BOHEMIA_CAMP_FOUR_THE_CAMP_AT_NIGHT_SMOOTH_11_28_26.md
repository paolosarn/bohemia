# CAMP FOUR: THE CAMP AT NIGHT, SMOOTH (BUILD 11/28zg)

The routine 'CAMP FOUR: camp at 60' (11/28 19:28 UTC): "camp at night smooth (rule 480: never choppy, the frame walk's budget), then
your handoff's NEXT (the injury days on our clock)". Rules 480(c), 495, 461(c) amended (gates in the foreground with a timeout).

THE INJURY DAYS ON OUR CLOCK (264(h)), named again: ALREADY LIVE since 10/26 (e8299097, CAMP's): ours.json struck_down_laid_up_days
[6, 8], engine/bohemia_long_injury.js LAID_UP_DAYS_MIN 6 / MAX 8, and the days run down on the map's own clock (engine/bohemia_condition.js
elapse: wound.left -= hours / 24, from the map's advance()). Read on main again this round; nothing to build. The routine's line can drop it.

## Measured before (the demo, a phone slowed four times, the GPU canvas: the frame walk's own phone)

The camp at 21:00, his men whole (the clock stopped), at rest, upright: 9.7 to 11 frames a second, the median frame 83 to 100 ms, every
frame over 33 ms, NOT ONE long task. A CPU profile of 4 s: the page's own code about 0.6 s (the screen's loop and draw 0.15 s, the phone's
tick 0.13 s, the 'nothing pops' check 0.08 s); the rest '(program)', the glass. Two layers on it: the camp's canvas (1170 x 2283) redrawn
whole every frame, and the map's canvas (1170 x 2343) under it, not drawn (MOTION 3's __THE_MAP_RESTS_UNDER_A_PLACE__) but still laid on
the glass. No CSS animation ran; the page's own edits about 15 a second (the phone's class and screen attributes).

Hiding the map's canvas alone: 23-29 -> 34 frames a second (one session). Hiding the phone as well: 35 (the phone is UI TWO's: named, not
touched).

## What changed (each with its switch back; rule 495(e): where the cause was)

1. THE CAMP DRAWS ON THE KEY (slices/bohemia_camp_look.js, the camp's own module; window.__CAMP_EVERY_FRAME). At rest nothing on the
   camp moves between keys: his men's acts and idles step three keys a beat (engine/bohemia_idles.js keyMs = beat / 3), the fire is keyed
   (fireKey), and what runs smooth there (the firelight's flicker, a sleeper's breath) reads the same sampled six times a second.
   rests(now) is true only while nothing moves smoothly: the set-up done, no glide (a turn of the phone), no morph, no man walking or
   rising; with the clock stopped, the tape and the bars gone (they fade); with the hours running, never through the dusk or the dawn
   (the night laid over the day 17:00-19:00 and 05:00-07:00, kept every frame with half an hour each side). restSkip(now, busy, view): the
   screen's loop skips a frame between two keys of a camp at rest; a finger on the glass (or 0.7 s after one), a pinch, a sheet's flip,
   the pinch out, his main man walking (his step taken first) or the view moving: every frame. The screen
   (slices/BOHEMIA_SETTLEMENT_SCREEN.html loop) calls it once: no patch block, no hook line.
2. THE MAP LEAVES THE GLASS UNDER A PLACE (slices/BOHEMIA_CITY_WORLD.html, inside MOTION 3's __THE_MAP_RESTS_UNDER_A_PLACE__ block;
   window.__MAP_SHOWN_UNDER). While a place covers the glass (mapUnderAPlace) the map's canvas is hidden; never while the place is pinched
   out over it (its frame's data-bg); back the same frame it stops covering. The map draws only when asked, so the first cut (in render)
   never ran at rest: it looks once a frame now (mapOffWatch, a frame callback: after the input that moved anything, before the paint; a
   frame with no place open costs one style read). Towns get it too.

## Measured after (the same phone, the two ways in one session, window.__CAMP_EVERY_FRAME as the plant)

- Upright, the camp at rest at night: every frame 15.8 and 14.6 fps (median 66.7 ms) -> on the key 39.8 and 39.1 fps (median 16.7 ms);
  2.33x to 2.52x across runs; 0 long tasks. On its side: 16.8 and 16.9 -> 47.3 and 46.7 fps; 2.80x.
- At full speed (no slowing): 60 fps, 1,107 frames skipped against 127 drawn (about 6 pictures a second).
- The camp after a fight at rest (THE CAMP IS THE FIGHT'S BOARD F1, this box's software raster): 60.0 and 60.0 fps, the voted-NO camp
  60.0 (before this round 19 to 31 against 47 to 54): F1 GREEN.
- The night camp while his men heal (the clock running, a long heal): every frame about 10 fps -> on the key about 19 to 20 (one session,
  the hours crossing the night).
- Crossing midnight on the camp's clock: no long task (a 3.8 s frame once seen in an 'every frame' window did not come again).
- The slow frames left are the key frames themselves: a full repaint of the camp's canvas on this box's software GPU (worst 83 to 166 ms
  at 4x). A phone's GPU paints it in a few ms; the frame walk counts the PAGE's hitches as the ones that travel, and this camp has none.

## Gates (each alone, in the foreground, with a timeout)

THE CAMP RESTS ON THE KEY (new, in the suite, solo) 5/0 upright and 5/0 on its side: K1 once a key (6 to 7.5 pictures a second, more
skipped than drawn), K2 the frames come back (2.33x to 2.80x), K3 the map off the glass under the camp and back on the road, K4 a finger
draws every frame, P1 the old way planted reads every frame drawn. PINCH OUT TO THE MAP 8/0, THE UI HOLDS ITS FRAMES 27/0, A TOWN IS
SAFE 12/0, HIT THE ROAD 13/0, MAKE CAMP FROM THE FIGHT 11/0, CAMP HOLDS UNTIL HE ENDS IT 14/0, THE CAMP COMES ALIVE 7/0, THE CAMP READS AT
A GLANCE 15/0, THE HEAL BUTTON 16/0 (15/1 once: H5's tape read, as last round), THE CAMP WAITS FOR HIM 18/0, THE CAMP IS PITCHED ON THE
BOARD 8/0, THE CAMP LOADS IN ONE GO 6/0 (5/1 once at 9.4 s of its 9; 8.9 s the next run: the box's second either way), THE CAMP IS
THE FIGHT'S BOARD 33/3 (F1 green now; Cn3 'not measured' and Cn5 on its side, the legs red on main, MOTION 3's line). THE PATCH LAYERS
ONLY GO DOWN: this lane's counts unchanged (CITY_WORLD 152/1788/16, SETTLEMENT_SCREEN 57/400/0); its R5 (42 pasted copies against 41)
is red on plain main since STAFF 3's 688334b4e.

## Named, not done (next)

1. The phone costs frames over the camp: with it hidden the camp at rest read 35 against 22-29 (its tick reads every frame's iframes,
   its 'nothing pops' check reads visibility every frame): UI TWO's and UI's, routed by this record.
2. The key frames themselves on a GPU (PLUMBER 8's frame walk) before cutting the canvas's size.
3. His watchman stands half off the left edge of the upright glass at night (the camp's layout: his watch spot).
4. From before: HEAL cold; the followers' carts in the set-up; Cn5 (a man at the dead by day while his men mend).

[bb Battle Brothers: the camp between contracts is a still screen; nothing moves that has no reason to.]
[analog horror: a security camera at night records six frames a second, and nobody watching can tell.]
