# ROSTER (the crew screen and its tile)

## ROSTER TWO, 12/12 -- VAMILY rule 624 (a) to (e), ask rows 1098, 1101 -- SHIPPED (BUILD 12/12 STAMP)
- WHAT: the crew screen's FRONT/BACK line-up (slices/BOHEMIA_ROSTER_SCREEN.html). Every man is ONE TILE drawn by ONE function
  (slices/bohemia_crew_tile.js, `BohemiaCrewTile.fill(el, man, {mark})`): his bare face cropped on his eyes (eye line 0.42 of the
  box, the box 3.2 eye-widths across, the same for every man), his first name in a slim band, at most ONE mark (a wound's days,
  else a level or perk waiting). Helmet off in the tile only (on his body, his card figure and his HEAD slot as before). Mood face
  and knockdown beads retired from the tile (his card keeps the mood line; HITPOINTS keeps the injury mark).
- STATIC: FRONT, BACK, KEPT, LAID UP are CSS grids `repeat(9, minmax(0,1fr))`, each cell `aspect-ratio:5/6` (square on its side), contents
  absolute; 18 slots one box (37.67 x 45.20 upright, 41.34 x 41.34 on its side), unchanged after a real drag. The picked man talks
  on his tile through the crop (BohemiaCrewTile.talk; the old F.talk put the helmet back on, uncropped).
- EYES TABLE: tools/bohemia_roster_two_eyes.py -> slices/bohemia_crew_tile_eyes.js (174 measured from PORTRAIT's '_look_l'
  frames; 44 estimated, listed under `est`). Re-run it when PORTRAIT renders new faces.
- GATE: gates/the_crew_screen_shows_faces_gate.js (THE CREW SCREEN SHOWS FACES), 40/0 on 390x844, 360x740, 844x390; --plant
  turns 8 legs red. Pictures: records/target/roster_two/ (before_*, after_*). Record:
  records/BOHEMIA_ROSTER_TWO_THE_CREW_SCREEN_SHOWS_FACES_12_12_26.md.
- RE-AIMED to 624: the_armour_he_wears_shows C2 (the line's face stays bare with the helmet on; C1 still proves the helmet on the
  body), the_crew_screen_at_fourteen (36 wide not 44; its plant is the grid made 46 pt), no_face_from_a_body (a tile compared
  through its crop; the gate stays QUARANTINED for its other screens).
- NOT DONE / NEXT: nine a line stays (the fight reads the place; folding to 5+4 gains 4 px, measured, and breaks the line). If he
  still calls it tight, the next lever is the screen's height budget upright (100 to 140 px spare under the stash), not the grid.
  PHONE ONE may reuse the tile for the fight's line-up in the phone.
