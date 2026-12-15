# SCAVENGE THREE: ONE CLEAN SCREEN, EVERY MAN ON THE GROUND (12/15/26)

Ask rows 1178 and 1179. Lane SCAVENGE THREE (opened by the coordinator 12/15; SCAVENGE TWO's 12/14j made every lot search open the
game and did not touch these). Gate THE SCAVENGE SCREEN IS CLEAN (gates/the_scavenge_screen_is_clean_gate.js, in the suite after EVERY
LOT GIVES A TURN). Pictures: records/target/scavenge_three/.

## s1 What he said

- Row 1178, his phone, the scavenge game's page: three dots and X2, rows HOUSE 0 / GROUND 0 / CAR 1 with dim pictures, THE BAG with two
  medkits, ammo and a bottle drawn over the LEAVE key: 'look at this ai horeshit slop on the phone bro!!!! ur leaking ai slop man wtffff'
- Row 1179, his laptop, the scavenge board: one of his men standing giant on the rooftops at the top left, the other not drawn at all:
  'look at how fucking one of my guys are invisible on this shit bro wtf!!!'

His two shots are not in records/paolo_screens/; this lane worked from the rows' own descriptions and reproduced both from his late save.

## s2 Reproduced first, from his late save (day 52, twelve men; tools/bohemia_coordinator_late_save_eyes.js's seed)

THE PHONE (1178), Homeless, upright 390 x 844, three spots played on the beat: the page held a canvas strip of four dots with the combo
'X14' beside them, the rows 'HOUSE 0 / GROUND 2 / CAR 1' (the word of the thing and a bare number; a row a man could not take dimmed to half),
'THE BAG' with the finds wrapping in it: the bag box was 36 px tall with a min-height that let it shrink, and the third find (a battery) wrapped
to a second line at 776 to 800 px, over LEAVE at 786 to 814 px. Exactly his picture.
records/target/scavenge_three/BEFORE_UPRIGHT_THE_PHONE_A_BATTERY_ON_LEAVE.webp.

THE BOARD (1179), every camp's lot (Colorful, Homeless, Trades, Volunteers) at the three sizes:
- Sideways 844 x 390: Homeless drew 10 of 12 men, Trades 10 of 12 (BEFORE_SIDEWAYS_HOMELESS_10_OF_12_DRAWN.webp, _TRADES_).
- Colorful sideways: five men stood on a tile with a two-storey house right in front of them (south), so the house's roof was painted under
  their feet and they read as standing ON it (BEFORE_SIDEWAYS_COLORFUL_FIVE_BEHIND_HOUSES.webp). The laptop: one man the same at Colorful.
- The laptop: the man was a fixed 100 points on ground whose rows are 68.7 points (1.46 rows); the fight draws him 1.8 rows (124 points).

THE CAUSES, in slices/BOHEMIA_SCAVENGE.html:
1. A man dropped: the crew's knot was gathered on one view and the view was then moved (to frame the knot and the lit things, or to a thin
   lot's other things) without gathering again; the men the new view put off the glass were filtered out (onGlass), never drawn.
2. The rooftop man: when every man was filtered out, the first was put back alone on the fight's deploy tile (c.x, c.y: the fight's line at
   the board's edge, often a roof). With his two men, that is one man missing and one on the rooftops: his picture.
3. Standing on a roof: the board is drawn flat and the men over it, so a man on open ground with a raised tile south of him has that house's
   roof painted under his feet (a roof is lifted up to 0.8 of a row: records/target/bb/ours.json roof_storeys rise [0, 0.2, 0.45, 0.8]).
   The knot's test and the spots' stand tiles never looked at the tile in front.
4. The size: MAN = 100 / 98, a fixed 100 points, while the fight draws a man MAN_ROWS 1.8 rows of his own ground at every zoom (rule
   288(b), slices/BOHEMIA_FIGHT.html rigScale; it was 104 then 98 fixed under the 9/21 law, newest wins).
5. A resize (the phone turned, the laptop's window changed) re-framed the view on the fight's deploy column, not on the knot, leaving men
   off the glass.

## s3 What is in the game now

THE PHONE'S PAGE IS ONE CLEAN SCREEN (slices/bohemia_phone.js scavPaint and its styles; slices/BOHEMIA_SCAVENGE.html phoneView):
- A row: the thing's picture (cut from this very board), what a press sends a man to do, and how many are left, whole lines by id:
  SEARCH A HOUSE / 2 LEFT, DIG IN THE JUNK / 3 LEFT, SIPHON A CAR / 1 LEFT; ALL DONE when none are left (the row sunk, not dimmed). The row
  a man is on goes amber and says what his thumb does now: ON HIS WAY, then TAP ON THE BEAT (a house), LISTEN, TAP IT BACK (the junk),
  HOLD, LET GO (a car). A row is never disabled: while a man plays, a press on it is still a beat on the pad.
- FOUND: one well for every lit thing on the block (one thing or nothing a thing), three across; a find flies into the next empty well and
  stays inside it. Nothing can spill: the wells are there from the start.
- LEAVE (TAKE IT ALL at the haul) alone at the foot. The rows scroll if words grow (law 18: 40 percent longer survives); nothing overlaps.
- GONE: the beat strip (the four dots) and the combo number. The beat is seen on the dial over the man, where his eye is.
- THE HAUL's header says WHAT WE FOUND, with no bare count beside it.
- Words: slices/bohemia_scavenge_words.js (rule 644, law 18: ids, whole lines with slots, the one line filler). draft:true.
- The tape's text ghost on the row words is one pixel (two smeared the 7 px line on the tin).

EVERY MAN ON THE GROUND (__EVERY_MAN_ON_THE_GROUND__):
- The knot is gathered LAST, on the view the glass shows, for every man the board dealt; nothing filters a man out, nothing puts one back
  on the deploy tile.
- A man stands only on open ground (passable, not raised, not a roof, not a car or a heap) with nothing raised in front of him, his whole
  body (feet to head, shoulders' width) on the glass and clear of the phone, and never straight behind a mate (a man 1.8 rows tall hides a
  mate less than a row behind him unless the mate stands 0.4 of a tile aside; the gate caught THE PIT at 1.9 percent of himself behind a
  mate once the knot closed up, the fight staggers its line the same way). The knot keeps together: its sunflower reaches 2.6, then 3.2,
  then 3.8 tiles, closing up as it goes; a tight block then takes the open tiles nearest the heart, a man a half tile.
- The spots' stand tiles (slices/bohemia_scavenge_game.js standBeside, groundFront) are never behind a house either, and a heap is never
  under a house's front, so a man sent to a door or a heap stays on the ground.
- AT THE FIGHT'S OWN SIZE: his sheet's 98 px ruler drawn MAN_ROWS 1.8 rows of this ground, never under 49 points, snapped to whole sheet
  pixels within 6 percent (the fight's ART_SNAP): 98 points upright and on its side (rows 53 and 54 points), 124 on the laptop (rows 68.7).
  The warm bake cuts his drawings at that size (the zoom hangs on the glass only). His shadow, the dial over him, the result's plank, the
  combo's pop and the haul's clearance all follow his height.
- A resize keeps the knot and the lit things in view, sizes the man for the new ground, and gathers again any idle man off the glass.

## s4 The gate

gates/the_scavenge_screen_is_clean_gate.js, registered as THE SCAVENGE SCREEN IS CLEAN. From his late save at 390x844, 844x390 and 1920x1080,
every camp's lot with a real finger (a mouse on the laptop):
- M every man the board dealt is drawn; each SEEN by his own pixels (the game's canvas read with him and with only him left out, three pairs:
  window.__SCAV_HIDE, a gate's hook), his whole body inside the glass and clear of the phone, on the ground with nothing raised in front, at
  the fight's size.
- P spots played on the beat until FOUND holds three (the third find was the one on LEAVE): no picture over a key or out of its box or the
  page; LEAVE is what a finger finds at its middle; every row in words, its count in words; no bare number or 'x' and a number; no canvas.
- Planted (upright, on the live game and page): a find over LEAVE, a row 'HOUSE' and '0', the strip put back, a man taken off the board, a man
  with no drawing, a man stood behind a house: each red. The laptop: the fixed 100 point man: red.

Results (main + this lane's tree): phone upright 18/0, on its side 12/0, the laptop 13/0 (the man 98 points on 53 and 54 point rows, 124 on
68.7; 12 of 12 at all four camps at every size). Own-pixel shares 12 to 60 percent of a man's box (a man half behind the man in front of him
reads lowest; after the never-straight-behind rule the lowest is 32 percent). EVERY LOT GIVES A TURN 25/0 upright, THE SCAVENGE GAME IS PART
OF THE GAME 12/0, SCAVENGE IS THE RHYTHM 42/0, EVERY BUTTON ON THE PHONE 22/0, ONE GAME, NO FLOATING STRIP 19/0, DEMO BUILD 25/0, HANDOFF
10/0, PAGES PUBLISH 31/0; GATE REGISTRY 6/1 (the same 60 older orphans as main; this gate is registered).

Re-aimed in the same commit (the rule they guarded changed here): THE SCAVENGE GAME IS PART OF THE GAME S2 (the beat strip inside the phone
-> no strip, every row in words; the bag's pictures read from FOUND's wells), SCAVENGE IS THE RHYTHM B5 (the fixed ~100 pt man -> the fight's
own size), EVERY LOT GIVES A TURN and THE SCAVENGE GAME IS PART OF THE GAME's row picker (a row is never disabled now: the one a man cannot
take is .hold or .done). And two plants and one leg that leaned on the old code: THE SCAVENGE GAME IS PART OF THE GAME's planted column
swaps gather()'s new line; SCAVENGE IS THE RHYTHM's P2 ('a house and the detector') names those two kinds instead of taking the bench's
first two (a door behind a house is no longer offered, so the bench's first two became a heap and a car, and a car's let-go is judged wider);
LEAVE stays 28 points (26 was 23 on a phone held sideways, under B5's 24).

## s5 Checked against his standing screen laws (records/BOHEMIA_HIS_STANDING_SCREEN_LAWS_12_12_26.md)

1 every press on the phone (the rows, LEAVE, TAKE IT ALL; the board's spots are the board); 2 the phone covers nothing (no man under it);
3 small, the phone's own tin, wells and tape, one look; old words and the strip deleted, not hidden; 8 nothing pops; 12 the dusk and the
torches unchanged; 13 no placeholder: the rows' pictures are the real door, heap and car; 14 the finds are the things themselves; 15 a man not
yet cut waits and appears once; 16 one phone, the same page; 17 the three sizes, pictures below; 18 every word by id, rows grow or scroll.

## s6 Pictures (records/target/scavenge_three/)

BEFORE_UPRIGHT_THE_PHONE_A_BATTERY_ON_LEAVE.webp, BEFORE_UPRIGHT_HOMELESS.webp, BEFORE_SIDEWAYS_HOMELESS_10_OF_12_DRAWN.webp,
BEFORE_SIDEWAYS_TRADES_10_OF_12_DRAWN.webp, BEFORE_SIDEWAYS_COLORFUL_FIVE_BEHIND_HOUSES.webp;
AFTER_UPRIGHT_THE_PHONE.webp, AFTER_SIDEWAYS_THE_PHONE.webp, AFTER_UPRIGHT_COLORFUL_THREE_FOUND.webp, AFTER_SIDEWAYS_COLORFUL_THREE_FOUND.webp,
AFTER_SIDEWAYS_HOMELESS_12_OF_12.webp, AFTER_SIDEWAYS_TRADES_12_OF_12.webp, AFTER_LAPTOP_*.webp.

## s7 What I could not check

His own save (his two men, his own block at the lot); his exact laptop board is dealt from where his party stood. Every way his picture could
have come about is gone from the code (no filter, no deploy-tile fallback), and the gate holds the result on twelve men at every camp.

## s8 Lines

- [bb loot] Battle Brothers' loot screen lays every found thing in a slot that is there before it fills; FOUND now does the same, one well a
  lit thing, so nothing ever lands outside a box.
- [bb the brother on his tile] a brother on the tactical map is drawn at one size against his ground and stands on his own tile, never on a
  roof; the scavenge board's men now do the same, at the fight's own 1.8 rows.
- [analog horror] the phone's page is the tape's own tin and wells with one pixel of ghost; nothing on it is a number without a word.
- No VOTE card (rule 580: a fix, not his look or sound choice).
