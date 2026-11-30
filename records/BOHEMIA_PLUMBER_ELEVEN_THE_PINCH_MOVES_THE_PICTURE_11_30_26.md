# THE PINCH MOVES THE PICTURE (PLUMBER 11, 11/30/26)

Ask row 803 (filed by PLUMBER 10 11/29 to WORLD 13 and RUN; the routine handed it back to PLUMBER: 'make the pinch-out smooth on a
phone by fixing the root, never duct tape'). VAMILY rules 480(c) ('the map with its pan and pinch... no slideshow, no hitch'), 495(a)
(the fix where the cause lives), 400 (smooth is a budget). BUILD 11/30m - THE PINCH MOVES THE PICTURE.

## THE INSTRUMENT (kept this time)

`tools/bohemia_the_pinch_probe.js` is PLUMBER 10's scratchpad probes, rebuilt into tools/ and grown: one boot of the demo on the slowed
phone (390 x 844 at 3, touch, CPU 4x, the canvas on a GPU process), out of the town onto the map, the census's own gestures (pinch in to
the street x3, then pinch out to the far stop x4). For the pinch out it times every map draw (renderCity) and says how its ground came
('build:<why>' painted whole, 'gesture' laid from the last picture, 'zoom' the map's own ease, 'slide' travel); it splits the gestures
by the fingers the map's own window saw; it reads the top page's frames UNDER THE FINGERS (first finger to lift, the two pages' clocks
lined up by timeOrigin); `--dpr1` runs the same phone at one pixel a point (PLUMBER 10's split: what is pixels and what is code);
`--profile` gives the map draw's milliseconds by what it called; `--rows` every draw with who asked for it (a stack); `--plants` runs
the old way in the same boot.

## BEFORE (main 3ecfe59f, the demo upright, 4x, 3 pixels a point)

- 124 map draws in the pinch out, ALL 124 painted the whole ground: 83 'key' (the size changed), 41 'still' (at the clamp: the size
  stops changing at the far stop, the pan snaps, and a still map is always painted whole). 0 laid from the last picture.
- A draw 204 ms median, 282 at the 90th. Under the fingers (the old way in later boots): median frame 183 to 200 ms, 6.1 to 6.7
  frames a second, the worst 400 to 683 ms.
- WHY THE MAP'S OWN SHORTCUT NEVER SERVED IT (__THE_ZOOM_SLIDES_THE_LAST_PICTURE__, PLUMBER 7): a zoom OUT shrinks a picture painted
  with no margin, so it never covers the glass and the check refuses it; it runs two frames at most and only within 400 ms of a paint.
- TWO MORE CAUSES FOUND ONLY BY ASKING WHO DREW (`--rows`): (1) slices/bohemia_place_pieces.js, the places' 'cut still owed' timer,
  called render() straight from a setTimeout, outside the map's frames, so it was never folded into a frame's one draw and every one
  painted the whole ground: 21 of the 62 whole paints in one pinch out after the first cut; (2) every painter's tile that landed during
  the pinch blanked MAP_GROUND.key (the one draw for what lands), so the next move painted it all again.

## THE ROOT, AND WHERE IT LIVES

A pinch moves the CAMERA, not the ground. All in the map ground's own block in slices/BOHEMIA_CITY_WORLD.html (mapGroundBegin and the
functions beside it), plus one line in the place pieces' own module:

1. While two fingers hold the map (ZGEST.down, the input's own gesture state), inside the map's own animation frames, the ground is
   the picture already painted, laid at the camera's new size and place (`mapGroundLay`, now the ONE function both the ease and the
   pinch use: the ease's copy of that code is gone). The people, parties, plates, names and everything that moves are drawn fresh on
   it, at their own size (the person never grows with the zoom). It is painted again only when it runs out: grown past zoomK (2.2),
   shrunk past zoomKOut (1.45), or older than MAP_GROUND_FRESH_MS (4 s).
2. The picture stays the glass's own size (no margin: a pinch holds the memory a standing map holds). Where a pinch out shrinks it
   off an edge, `mapGroundUnder` lays the land and the whole painting (the coarser picture the sharp tiles are made from) in that
   strip only (clipped, the picture's box less a pixel so the two meet with no seam), the way a phone's map shows its coarser tiles
   until the sharp ones come. The land's first lines are one function now (`mapGroundLand`, used by the exact paint and the strip),
   and the soft painting is `vbCitySoftDraw` (cut out of vbCityDraw, used by it and the strip).
3. What lands during a pinch shows when the fingers lift: a landing blanks MG.key (the picture is not current); the pinch reads
   MG.shows (what the picture shows), so it keeps the picture under the fingers.
4. The lift owes the exact paint: the map's pointerup, where ZGEST.down goes false, calls `mapGroundGestureEnd`, which asks the map's
   one draw on the next frame (vbDrawSoon) when the glass shows a pinch's picture; with no fingers down that draw is exact.
5. slices/bohemia_place_pieces.js: the 'cut still owed' timer asks vbDrawSoon (the map's one draw on the next frame), never render().

`MAP_GROUND.zoomSlide = false` paints every move (the old way): the existing switch, now governing both the ease and the pinch.

## TRIED FIRST AND THROWN AWAY

A margin round a pinch's picture for it to shrink into (sized for zoomKOut, 2.8 times the glass's pixels, 7.57 million px). It cut the
whole paints in a gesture to 6, but: the painter's sharp tiles stop one block past the glass (vbTilesDraw culls to the glass +- one
block, vbTilesCover skips the soft painting when the tiles cover the glass), so the margin was bare desert where the city stands; and
the bigger picture made the worst frame under the fingers worse on this box (667 against 400 ms). A held pinch was screenshot with the
final design to see the strip with my own eyes: the shrunk sharp picture in the middle, the coarser painting in the strip round it
(a seam you can see while the fingers hold), the exact map after the lift.

## AFTER (the same probe, the same box)

| | the old way (same boot) | now |
|---|---|---|
| map draws in the pinch out, painted whole | 109 to 114 of 109 to 114 | 26 to 34 of 105 to 112 (12 inside the gestures, 4 a gesture; the rest after the lifts) |
| draws under the fingers laid from the last picture | 0 in 100 | 87 to 88 in 100 |
| under the fingers, 3 px a point: median frame | 183 ms | 100 to 117 ms |
| under the fingers, 3 px a point: frames a second | 6.1 to 6.6 | 8.8 to 9.1 |
| under the fingers, 1 px a point (the code): median / fps / worst | 33 ms / 23.2 / 183 ms | 17 ms / 28.3 / 117 ms |
| a draw, 1 px a point: laid / painted whole / the old way's every draw | | 36.7 / 70.9 / 61.9 ms median |
| the biggest ground picture | the glass (2.74 M px) | the glass (2.74 M px) |

The new way also gets through the same gestures sooner (the driver's touches wait on the page): two pinch outs recorded in 11.3 s
against 20.7 s the old way (records/target/plumber/the_pinch_moves_the_picture_11_30.mp4, the old way on the left, real time).
SMOOTH IS A BUDGET's own pinch leg at 1x, same box, same hour: out 52.5 fps, worst 100 ms, 3.4% over 33 ms (main without this:
45.4 fps, worst 116 ms); A1 and A2 (the picture the glass's size through the pinch) green.

## THE GATE

`gates/the_pinch_moves_the_picture_gate.js` (THE PINCH MOVES THE PICTURE, in the suite, solo, ~7 min), 12/0: G1 laid share >= 70 in
100 (87), G2 whole paints a gesture <= once per 1.3x of zoom + 2 (4 of 9 each), G3 every lift settles on a whole paint within 500 ms
(1 to 6 ms), G4 the quiet lift (the lift alone brings the exact paint), G5 under the fingers the median at most 0.75 of the old way's
and 1.15x its frames a second (same boot), G6 the picture the glass's size, G7 every frame the geometry says is bare at an edge laid
the strip (worked out from the picture's own place, 70 of 70), G8 a glass painted #ff00fe keeps none of it at its four corners after
one pinch out frame, E1. PLANTS, each red: P1 the old way (0 in 100 laid), P2 a lift that owes nothing (the glass stays on the
pinch's picture), P3 nothing under the picture (all four corners #ff00fe).

## WHAT IS LEFT, NAMED (not fixed here)

1. THE PEOPLE AND EVERYTHING DRAWN ON TOP are now the pinch's cost: a laid frame is 36.7 ms at 4x on the code alone (1 px a point).
   By the profile (1 px a point, whole pinch out): the crowds 546 ms (mapCrowdDraw > mapPersonDraw, with the depth cut 380), the
   company's pass 288, the traffic 173, the places 108, the plates and names ~100. WORLD (18, 19) and CHARACTER (row 769: the map's
   people as bitmaps). The ground is no longer in that list on a laid frame.
2. AFTER THE LIFT the painter's tiles for the new zoom land over the next second and each landing frame paints the whole ground again
   (4 to 6 whole paints after each lift on this box). The root there is the painter's: a landed tile laid INTO the standing picture
   instead of a whole repaint. WORLD's (VBT); not touched this round because WORLD 18 and 19 are working the map.
3. A STILL MAP IS ALWAYS PAINTED WHOLE (the 'still' rule): the cache has no word for 'nothing in the ground changed' beyond the many
   modules that blank MAP_GROUND.key; a draw asked inside a frame of a still map at the same camera could lay the last picture if every
   change to the ground blanked the key. Measured nothing on it; named as the next root for this block.
4. THE STRIP'S SEAM: while the fingers hold, the coarser painting round the shrunk picture shows as a seam. A margin was the other way
   and it was worse (above). Drawing the kept sharp tiles in the strip instead of the soft painting would close it at ~20 ms a frame
   at 4x (vbTilesDraw's loop): a trade for WORLD and him.
5. THE FAR END IS PAINTED F12 is red on main with and without this change: it reads the old map cast ('no cast'), which the demo
   stopped carrying (rule 174); a stale leg, RUN's.
6. SMOOTH IS A BUDGET (on the quarantine, LOAD): main without this change read 7 red on this box this hour, with it 3 (the travel
   legs P1 far and opening stop, F2 map far): travel is not touched by this change; the travel ratchets are this box's.
