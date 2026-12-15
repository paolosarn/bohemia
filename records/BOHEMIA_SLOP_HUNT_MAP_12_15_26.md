# SLOP HUNT MAP, THE SCORECARD (12/15/26; ask row 1226; VAMILY rule 664)

PAOLO 12/15: 'BRO IS IT POSSIBLE YOU JUST FR HUNT DOWN ALL THE DOGSHIT AI SLOP IN THE GAME TO CLEAN IT UP HOLY FUCK THAT WOULD BE FUCKING NICE'.
MY AREA: THE WORLD MAP (its painting at every zoom, names, markers, parties and the cart, road cards on the map, the map's phone and feed,
the top bar, travel, camping on the map, fog, the solar side, the golf course, the freeway and spaghetti bowl, the Strip).

## HOW I LOOKED
- The checklist is his own words: every ask row that called something slop, AI, dogshit, ugly, fake, ghost, invisible, floating,
  cluttered, empty, not making sense or confusing, plus his standing screen laws, and since rule 664 the coordinator's SLOP LIST
  (records/BOHEMIA_THE_SLOP_LIST_12_15_26.md, ten kinds). Each find below names its kind (K1 to K10).
- The walk: the demo, his late save (day 52, twelve men, 44,000 batteries) and a fresh start, on the phone upright (390 x 844), sideways
  (844 x 390) and the 1920 x 1080 laptop, at four zooms each (the far stop, 30 and 60 percent of the way in on a log scale, the near stop).
- THE EYES: tools/bohemia_slop_hunt_map_eyes.js <profile> <outdir> <steps.json> [late|fresh] [explored|fog|nofog]. It is the
  coordinator's late-save eyes with the FOG ON. The coordinator's tool opens with the fog lifted (the bench's valley, where every band on
  the map counts as in sight), so its far stop shows a heap of hundreds of people no player ever meets (find 3). 'explored' is the fog on
  with the whole valley already crossed (what a game from before the fog keeps): the places show as on his day-52 map, and the living
  only inside his sight. Steps: z:<0..1> zoom, L: leave the town he starts in by the phone's own LEAVE key, s: a picture of the whole glass.

## THE FINDS

ASK ROWS: find 1 is row 1251, find 2 row 1252, find 4 row 1253.

### 1. A TAN BOX STANDS IN FOR EVERY FAR PLACE WHILE ITS PAINTING COMES. FIXED, BUILD 12/15ze. (K7 placeholders; screen laws 13, 15; rule 634(d))
- Seen: pinched out to the far stop, every place out past the valley (Corn Creek, Mt Charleston Lodge, Goodsprings, Sandy Valley,
  Pahrump, Mercury, Searchlight...) stood as a flat tan square (#c8a558, 10 x 12) on a dark oval: 19 at once on the phone upright, for
  up to about 15 s on the laptop (442 tan pixels at 3 s, 46 at 15 s). It was the fallback in slices/bohemia_region.js drawPlaces while
  the place's patch was still being painted on the pool.
- Pictures: records/slop_hunt_map/01_far_land_stand_in_boxes_before_upright.webp (before), 01_far_land_box_before_and_after_laptop.webp
  (left before, right after: Corn Creek with no box).
- Fix: nothing is drawn until the painting is in; it appears once, as itself (the valley's towns already did this, rule 634(d)). The
  name and the tap keep their place. BOH_REGION.waiting counts this frame's waiting places.
- Gate: NOTHING STANDS IN ON THE MAP, M1 (planted __SLOP_STAND_IN_BACK goes red: 775 box hits).

### 2. DESI HAS TWO FACES ON THE MAP. FIXED, BUILD 12/15ze. (K6 mismatch; ONE ID ONE WHOLE PERSON; rule 272 and the third votes)
- Seen: DESI's hint ('Tap anywhere on the map and we walk there') showed a bare grey head; a minute later DESI's own card on the same
  map (LOOK FOR GROUND) showed him in the green helmet his body wears on the map. One man, two faces, on all three glasses.
- Cause: the face maker paints the helmet through the wear file, which knows what each man wears only inside the map's page; the hint
  plate lives in the outer page, which never had it.
- Pictures: records/slop_hunt_map/02_desi_two_faces_before_laptop.webp, 02_desi_the_hint_now_draws_this_face.webp.
- Fix (slices/bohemia_ui_crashbox.js __THE_HINT_WEARS_HIS_HELMET__): the hint draws with the map's face maker once the map is up.
- Gate: NOTHING STANDS IN ON THE MAP, M2 (the hint's face pixel for pixel the map's picture of him: 0 of 7,343 lit pixels apart; planted
  __HINT_OWN_FACES goes red).

### 3. A HEAP OF HUNDREDS OF PEOPLE BURIES THE CITY AT THE FAR STOP. NOT IN HIS GAME: THE BENCH'S. (K8 crammed)
- Seen only with the fog lifted (the coordinator's late-save tool): every band and every gate crowd in the valley drawn at once, at
  least 0.55 of their size while the ground is at 0.107, a carpet of bodies over the whole city.
- With the fog on, the sight rule (536) holds: only what is in his sight is drawn. Picture: records/slop_hunt_map/
  03_the_heap_is_the_bench_not_his_game_upright.webp (left the bench, right his game).
- FOR THE COORDINATOR: pictures of the map from tools/bohemia_coordinator_late_save_eyes.js are of a map no player sees (fog: false).
  Use tools/bohemia_slop_hunt_map_eyes.js (explored) to judge the map.

### 4. ZOOMED ALL THE WAY OUT, THE LAND GOES AND THE NAMES FLOAT ON BLACK. OPEN, NEXT BATCH. (K4 floating; his 10/4 'the valley goes away')
- Seen on the phone upright and sideways: just after a pinch to the far stop, the land is not drawn: the glass is the black static, with
  the names, his men, the smoke and the lairs floating on it (0.8 s after the pinch upright; once still at 4.5 s sideways).
- Picture: records/slop_hunt_map/04_far_stop_land_gone_names_on_black_upright.webp.

### 5. AT THE FAR STOP THE NAMES CROWD AND STACK, AND SHOW THROUGH A CARD. OPEN. (K8 crammed, K9 not making sense)
- Seen on the phone: about 30 names at once, stacked in columns away from the places they name (MT CHARLESTON LODGE / RED ROCK / BLUE
  DIAMOND), and the map's names reading through DESI's see-through card (BOULDER BEA..., HOOVER DAM) sideways.
- Picture: records/slop_hunt_map/05_far_stop_names_crowd_and_show_through_the_card_sideways.webp.

### 6. AT THE NEAR STOP: THE FREEWAY'S CARS READ AS LUMPS, AND REMNANTS IS AN EMPTY DARK DISK. OPEN.
- Pictures: records/slop_hunt_map/06_near_stop_freeway_cars_as_lumps_laptop.webp, 06_near_stop_remnants_an_empty_disk_laptop.webp.
- The town's disk: FOR SLOP HUNT TOWNS if it is the town's own painting; the freeway's cars are mine (the map's painting).

## ROUTED, NOT TOUCHED
- The map's markers (lairs, camps, flags, skulls, the tiny glyphs): FOR MARKERS ONE (ask row 1229).
- Roads outside the city and his party out there: FOR OUTSIDE ONE (ask row 1236).
- Words typed in and cards' length: FOR SAY LESS TWO; motion and transitions: FOR SMOOTH ONE and SMOOTH TWO.

## BUILDS
- 12/15ze NOTHING STANDS IN ON THE MAP: finds 1 and 2. Gate NOTHING STANDS IN ON THE MAP 6/0 on the phone upright, sideways and the laptop (two planted reds red on each).
