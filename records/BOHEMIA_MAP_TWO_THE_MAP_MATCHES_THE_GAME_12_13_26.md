# MAP TWO: THE MAP MATCHES THE REST OF THE GAME (12/13/26)

Paolo 12/12-12/13: "too much off-screen location text on the map"; "the map says less" (rule 608); "Nothing pops up; text comes from a
mouth" (screen law 8); "so many things that need to be connected a lot better... these inconsistencies is really breaking my heart."

The job (the coordinator's VAMILY, 12/13): the map's routed items from HUNT ONE (#13, #16, #17) and SWEEP ONE (the camp's boulder, the
names through the phone's glass), each with before and after shots at phone size upright and sideways, then the map replayed at every
zoom, day and night, and anything else that does not match fixed inside the map. A gate leg for each fix a machine can see.

## HOW IT WAS PLAYED
The demo (slices/BOHEMIA_DEMO.html, BUILD 12/13k before, 12/13y after) on this box, a stranger's game (fog on), driven by real taps:
NEW GAME, the first town, LEAVE, the map, his first boss found (THE POT, his sign read) with his crew two blocks off, a road fight won
and LEAVE on the spoils, a camp made with the phone's HEAL. One tool plays it both ways and writes every picture:
`node tools/bohemia_map_two_shots.js <before|after> [u|s]` -> records/target/map_two/<tag>_<u|s>_<n>.jpg and <tag>_log.json.

## WHAT WAS WRONG, MEASURED (before, BUILD 12/13k)

1. NAMES THROUGH THE PHONE'S GLASS (SWEEP ONE's routed list, HUNT ONE #17). The phone's wallpaper is the map's own picture round his crew,
   twice up (slices/bohemia_phone.js P.wall; Paolo 10/26: 'it reflects the street tile you're on'), and it was copied off the FINISHED
   glass, names and all. The phone's play and heal keys are see-through and its feed sits on the wallpaper, so map names read inside the
   phone: 3 of 4 phone shots (before_u_1_glass 'CARAVANS' between the keys, before_s_1_glass 'VOLUNTEERS', before_s_2_boss_glass
   'THE KITCHEN' behind the feed). On a camp's peek the same ('ANARCH...' behind the play key, SWEEP ONE s30).
2. LABELS PILED AT A BOSS (HUNT ONE #17). At his first boss, at the play zoom: 'THE KITCHEN' (his place's name, slices/bohemia_bosses.js)
   over 'THE POT · 3' (his count, slices/bohemia_his_map.js), both painted BEFORE the crew, so a crewman's head cut 'THE KITCHEN' in half
   (before_u_2_boss). Rule 608's own number (BohemiaMapLess.PLACE_TW, 40 px a block) says a place that is not a town names itself only up
   close; this painter was the one that never asked it.
3. SPEAKERLESS BOXES ON THE MAP (HUNT ONE #16). The four HUNT ONE named (CONTRACT FROM..., SETTING OUT..., THEY ARE DOWN..., NETWORK CAME
   THROUGH...) were all the map's #packline, which SWEEP ONE's BUILD 12/13g moved into the phone's feed. Re-measured on 12/13k: on the
   map, at the boss and back from a fight, every box of words outside the phone and the bar is DESI's card, with her face. Nothing left to
   fix; the gate now holds it (G3).
4. THE TAPE OVER THE TOP BAR, BACK FROM A FIGHT (HUNT ONE #13). The come-down from a fight is MOTION's camera rewinding (REW, the
   timecode, the camera's corners): its words sat 16 px down, over the top bar (the bar to 44 px): 25 of 35 reads over the bar upright, 30
   of 56 sideways (before_log.json 'osd'). The 'close city view' HUNT ONE saw is that rewind's own climb through the pictures it came down
   through; played straight it lands on the fogged map in about a second and a half. On one planted walk (the boss's fog revealed between
   the way in and the way out) its last picture had no fog, then the fog came: not seen on a straight walk.
5. THE CAMP'S HUGE BLURRED BOULDER (SWEEP ONE's routed list). Not one prop: the whole camp ground. The camp stands on the fight board of
   its block (CAMP THREE), and to cut out the few tiles a camp shows, the WHOLE 20 x 15 board was baked, so CAMP_BAKE_PX held it at 237 px
   a tile (every piece drawn at 0.46 of its own pixels), and the camp screen shows a tile about 1,390 phone pixels wide: the ground and
   every tree, boulder, car and house front reached the glass 5.9 times blown up (before_u_5_camp: a Joshua tree as a smear the height of
   the phone; a3 in this lane's scratch, a boulder in SWEEP ONE's u30).

## THE FIXES (BUILD 12/13y - THE MAP MATCHES THE GAME; cut as 12/13l, main had reached 12/13x when it rebased)

- THE NAMES ARE DRAWN LAST (slices/BOHEMIA_CITY_WORLD.html __THE_NAMES_ARE_DRAWN_LAST__, mapLatePlate / mapLateFlush): a painter that names
  something on the map hands the plate to the map's late pass: his map's plates (the boss's count, pins, places, the sell overlay), the
  bosses' place names, the camps' and lairs' names (slices/bohemia_his_map.js, slices/bohemia_bosses.js, slices/bohemia_world_state_map.js).
  They are painted with the towns' plates, after everybody walking, in the one list of boxes __NO_NAME_COVERS_ANOTHER__ keeps: a boss's
  count stands where it is; any other name that would sit on one already placed steps up a line (three tries) or waits for a closer zoom;
  the boss's skull keeps its room so a name up close steps over it. A page without the map paints at once, as before.
- NO NAME THROUGH THE GLASS (__NO_NAME_THROUGH_THE_GLASS__, mapWallTake / window.mapWallDraw; slices/bohemia_phone.js P.wall): the phone's
  wallpaper is copied from the glass in mapPlatesDraw's first line, before any name is painted (the night's wash laid on it), one small
  copy a frame while the phone asked within five seconds. The phone draws that. window.__WALL_FROM_GLASS = the old copy (the gate's plant).
- ONE NAME A SPOT (slices/bohemia_bosses.js placeNamed): his place's name before he is down comes from PLACE_TW up, like every other place;
  his count stands at every zoom. At the play zoom his spot carries ONE name; up close both, stacked, nothing touching (after_u_2_boss,
  after_u_2_boss_close_27). And it slides inside the glass like every other name (BohemiaMapLess.glassFit): after the rebase onto BOSSES
  TEN (his place now a block of the city's own painting, one block beside his door) it hung off the glass's right edge up close and waited.
- FOUND ON THE REPLAY, FIXED: ANOTHER TOWN'S NAME UNDER HIS FEET (__NOTHING_IS_DRAWN_OVER_THE_CREW__ in mapPlatesDraw). At the play zoom on a
  stranger's game, REDS (a town up in the fog) was stepped under HIS feet one line below CARAVANS, the town he stood at: two names piled at
  his crew and one of them not there at all. Now only the town he stands at (and a job's or a lit name) steps under him; any other town's
  name that would lie on him waits for a closer zoom.
- THE TAPE UNDER THE BAR (slices/bohemia_motion.js barFoot, osdOn and osdPause): the tape's top corners and its words start under the
  lowest top bar showing (the map's or the fight's #bmtb, in the top glass's pixels); 0 when no bar shows. The rewind itself is MOTION's
  and stays.
- THE CAMP AT ITS OWN PIXELS (slices/BOHEMIA_FIGHT.html __THE_CAMP_AT_ITS_OWN_PIXELS__, campSharpWindow, in the camp's own section of the
  fight page): the bake runs as before (it loads the board's pictures, its seams and its dead), then the window the camp shows is painted
  again by the fight's own sharp painter, groundOn (the close camera's: a laid board's streets and houses, a dealt board's blocks, the
  seams, every piece, the lamps, the grid, the night's pools), through the page's own camera set for that one draw and put back, at up to
  the art's own 515 px a tile under the same pixel budget. Measured on laid blocks (the map's own streets, the common case), upright and
  sideways: 515 (was 237), the upright picture 500 x 888 (was 230 x 409), the sideways 1123 x 595 (was 517 x 274). Its cost, read off
  the bake's own steps (t.steps, 'the sharp window'): 22 ms by day and 55 ms by night, one task each, in a camp bake of 4.2 s. The scavenge game (no grid) keeps the bake's window. window.__CAMP_WHOLE_BOARD = the way it was.
  (A first try cut the dealt board to the window with the fight's own cut, rule 79; it could not reach a laid board, which is most of the
  city, and was replaced by the sharp painter before anything shipped.)

## SHIPPED
BUILD 12/13y - THE MAP MATCHES THE GAME, main c86c0b7a9 (the gate 31/0 on the rebased tree, upright and sideways). The after pictures
were taken on the build before the rebase (12/13l, the same changes); BOSSES TEN since paints a boss's place into the city's own
painting, which the gate waits for. VOTE card map-two-the-map-matches-12-13 (records/target/MAP_TWO_THE_MAP_MATCHES_12_13.webp).

## THE GATE
gates/the_map_matches_the_game_gate.js (THE MAP MATCHES THE GAME), upright and sideways, each leg with a planted before where a machine
can plant one:
G1 no word the map paints lies inside the phone's wallpaper (off the first town, beside the boss); G1P PLANTED the old copy carries them.
G2 one name at the boss's spot at the play zoom (his count); G2b up close his place's name and his count both, nothing touching; G2P
PLANTED the old way (a place named at every zoom, names not drawn last) piles two. G2c no other town's name under his crew. G3 no box of
words over the map without a face (the map, the boss, back from a fight); G3P PLANTED the old floating line is found. G4 the tape under
the bar on every read back from a fight, and both tapes laid from the bar's foot. G5 a HEAL camp's picture at 400+ px a tile; G5P
PLANTED the whole board's bake under 300. X nothing threw.

## THE REPLAY: THE MAP AT EVERY ZOOM, DAY AND NIGHT (after the fixes)
Played at a block 6, 11, 18, 31 and 49 px by day and 6, 18 and 49 px at 22:00, a stranger's game and his first boss. What matches now:
one name a spot, no name in the phone, the names over everybody, the tape under the bar. What does not match and is not the map's:
- THE PHONE'S TOP LINE IS CUT MID-WORD ('RENTICE BUILDS', 'T THE APPRENTICE BU', 'HE PIT BOSS IS GONE'): the feed's headline scrolls as a
  ticker and is caught mid-word on every shot. UI SEVENTEEN (the phone's apps).
- THE CAMP'S '■ STOP  NOBODY HURT' over the camp's ground top right, outside the phone (a press and words with no face; laws 1 and 8).
  UI SEVENTEEN (camp screens).

## ROUTED (this lane did not touch these)
- UI SEVENTEEN: the phone's headline cut mid-word on the map, in a town and in a camp; the camp's '■ STOP  NOBODY HURT' outside the phone.
- MOTION (not running): the come-down's climb is the designed rewind; if he still finds it long after the tape is off the bar, its
  length (IP.ms, two beats and the climb) is MOTION's to cut.

## PRE-PUSH (this box, three browsers at once unless said; every red run again on untouched main 17c06f719 the same way)
- Green: THE MAP MATCHES THE GAME 31/0 (both sizes), DEMO BUILD, PAGES PUBLISH, ONE GAME, NO FLOATING STRIP 19/0, NO NAME COVERS ANOTHER,
  THE MAP SAYS LESS, A STRANGER MEETS THE RAFT, SCAVENGE ONE (its sideways S3 red once in the loaded pack, green run again; green on main).
- A TAP OPENS WHAT HE TAPPED, sideways alone: all green here (P2 124 of 124 fingers); on main 156/153 (the museum's picture, 3 to the
  ground). Upright, in the pack, it runs past the 15 minutes on main and here alike.
- Red here and the same on main (not this build's): THE PHONE 174/10 (the fight's opening, the company screen, the beat read late in the
  pack; its wallpaper legs green, 0 of 25 points off; main ran out its 15 minutes with the same legs red); THE PLACE IN THE DARK 8/2 (main
  7/3, D4a a job's place on the phone); THE CAMP IS PITCHED ON THE BOARD 4/2 (main identical: the camp's page now sets out.grid to true or
  false at its end, SCAVENGE ONE's 12/13k line, so the gate's grid.ok read throws); THE CAMP LOADS IN ONE GO 3/3 (main identical, main
  slower: 29.0 s and a 2,985 ms task, here 24.8 s and 2,511 ms); THE WHY IS A TAPE 4/1 (T3, main identical); EVERY BUTTON ON THE PHONE B6
  (the fight's line-up drag, main identical); THE ZOOM DOWN INTO THE BOARD 25/7 (main 23/9, the frame-timing legs at 4x).
- On the quarantine list already: FACTION COLOUR (ALIVE STALE), THE CAMP IS SET UP ON THE BOARD (FILED, ask row 681), THE FIRST THREE
  BOSSES (UNSURE, load-leaning; ran past its 15 minutes in the pack).
- Full suite unmeasured since the SUITE LINE's d97cecd3.

## PICTURES
records/target/map_two/: before_* and after_* for u (upright 390 x 844) and s (sideways 844 x 390): 1_map, 1_glass (the phone up close),
2_boss, 2_boss_glass, 2_boss_close_2, 2_boss_close_27, 4_back_1..4 and 4_back_end, 5_camp; before_log.json and after_log.json.
