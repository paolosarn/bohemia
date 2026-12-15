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

ASK ROWS: find 1 is row 1251, find 2 row 1252, find 4 row 1253 (closed), find 5 row 1263, find 7 row 1264, find 11 row 1269, find 12 row 1270.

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

### 4. ZOOMED ALL THE WAY OUT, THE LAND GOES AND THE NAMES FLOAT ON BLACK. CLOSED: NOT A BUG OF THE MAP, MY TOOL'S. (row 1253)
- Seen twice (phone upright and sideways): the black static over the land with the names on it. MEASURED after: the game's BEGIN lands
  after the company is in, and its fresh start lays a NEW GAME'S FOG over the 'explored' state my eyes had set a moment before; with
  REVEAL THE TOWNS the places' names show through that fog (rule 155(c)). That is the fog he asked for, not the land failing to paint:
  a clean run sampled every 250 ms from the pinch shows the land there from the first sample (0.37 s). The eyes and the gate now set
  the explored state after BEGIN (LOOP.startPaid).
- Picture: records/slop_hunt_map/04_far_stop_land_gone_names_on_black_upright.webp.

### 5. AT THE FAR STOP THE NAMES STACK INTO COLUMNS AWAY FROM THEIR PLACES. FIXED, BUILD 12/15zl. (K8 crammed, K9 no sense; rule 608)
- Seen on the phone upright at the far stop of his late save: 18 boxed names, and a name pushed up to three lines (42 px) over its spot
  to clear another, so MT CHARLESTON LODGE / RED ROCK / BLUE DIAMOND and ECHO BAY / VALLEY OF FIRE / CALLVILLE BAY / BOHEMIA BAY /
  BOULDER BEACH stood in columns, each far from its own ground.
- Fix (slices/bohemia_region.js and slices/bohemia_real_places.js __A_NAME_STAYS_BY_ITS_PLACE__): a name steps up one line at most;
  if that is taken too, the place stands unnamed (its building and its tap stay; the hover card names it). A job's place keeps its name.
  MEASURED: 18 names, steps up to 42 px -> 14 to 16 names, none over 14 px.
- Still seen, not mine: the map's names read through DESI's see-through card sideways (the card's 20 to 40 percent VHS backing, screen
  law 3): FOR SAY LESS TWO / the card's owner if he calls it.
- Pictures: records/slop_hunt_map/05_far_stop_names_crowd_and_show_through_the_card_sideways.webp,
  07_far_stop_names_before_left_after_right_upright.webp.
- Gate: NOTHING STANDS IN ON THE MAP, M4 (planted __NAMES_STACK red: 42 px).

### 6. AT THE NEAR STOP: THE FREEWAY'S CARS READ AS LUMPS, AND REMNANTS IS AN EMPTY DARK DISK. OPEN.
- Pictures: records/slop_hunt_map/06_near_stop_freeway_cars_as_lumps_laptop.webp, 06_near_stop_remnants_an_empty_disk_laptop.webp.
- The town's disk: FOR SLOP HUNT TOWNS if it is the town's own painting; the freeway's cars are mine (the map's painting).

### 7. THE SEVEN MAGIC MOUNTAINS' STONES STAND ON A TOWN'S NAME. FIXED, BUILD 12/15zl. (K3 cannot be; drawn over the wrong thing)
- Seen at the phone's far stop of his late save: a pink and yellow stack over the C of CHURCH. The landmark is drawn after the city, so
  over the town names the city had already painted (a name is read over the world: the town plates are drawn over everybody walking).
- Fix (slices/bohemia_region.js __NO_STONE_ON_A_NAME__): the stones are drawn round every name already on the glass.
- Picture: records/slop_hunt_map/08_stones_on_the_church_name_before_and_after_upright.webp.
- Gate: NOTHING STANDS IN ON THE MAP, M5 (a test name laid on the stones: 0 of its pixels change; planted __LANDMARK_OVER_NAMES red).

### 8. LOOKED AT AND LEFT, BY DESIGN
- The brighter stripe rolling down the dark (both phones, the laptop): the tape's tracking band (slices/bohemia_his_map.js, the analog
  horror law), on the beat.
- The pale band down the street from his men: his sight down the street (rule 151(g)), lit where he sees.
- The corner clock while he makes camp: the camcorder's clock of THE MOMENTS BETWEEN (his 11/2 ask on the camp's transition).

### 9. A FRESH START ON THE LAPTOP: THE MAP IS BLACK BUT A SPECK. OPEN, A CAMERA CALL. (K8 empty glass; screen law 17)
- His first map on the 1920 laptop (a new game, the fog): 98 percent of the glass is the dark, his men a speck in the middle; on the phone
  the same opening fills a fair part of the glass. The fog's radius is measured against Battle Brothers (rule 604(e)); the opening zoom
  on a computer is the phone's. Picture: records/slop_hunt_map/09_fresh_start_laptop_the_map_is_black_but_a_speck.webp.

### 10. THE TOP BAR ON THE LAPTOP: THE PHONE'S BAR STRETCHED. FOR WIDE TWO (or the coordinator).
- Seven readouts 300 px apart across a 1920 strip at the phone's CSS size; the days-left under the batteries and the water at 7 px.
  Picture: records/slop_hunt_map/10_the_top_bar_on_the_laptop.webp. Not touched: it is the bar on every screen, towns included.

### 11. ROAD CARDS SPOKEN BY THINGS, WITH A MAN'S FACE. FIXED, BUILD 12/15zp. (K6 mismatch; the 9/20 law)
- Seen firing the road cards on the map from his late save (phone upright): A CROW ON A BODY with a Remnants man's face over a scene
  in brackets; A DRONE IN THE DIRT and A RADIO ON A POLE with a Network man's face; CARTEL CHECKPOINT (a place for a speaker's name);
  THE PLASMA VAN (a van that talks). Text comes from a mouth with that mouth's face.
- Fix (records/target/BOHEMIA_ROAD_EVENTS.json): the courier, the drone and the radio are told to him by one of his own men ({man},
  his face, his words, needing a man); the checkpoint and the van are spoken by A CARTEL MAN and A MAN IN SCRUBS. Seen after: WILD ONE
  at the ditch, THE HUNTER by the drone, WILD ONE under the radio, A CARTEL MAN.
- Still seen, for CUSTOM ONE: carrying the Network's drone to the nearest town says CARTEL LIKES YOU (the near town's people, not the
  drone's owners: a filler where the words and the faction disagree).
- Pictures: records/slop_hunt_map/11_cards_spoken_by_a_crow_and_a_checkpoint_before_upright.webp, 11_cards_spoken_by_his_men_and_a_
  cartel_man_after_upright.webp.
- Gate: EVERY ROAD CARD HAS A MOUTH 6/0 (on the old file R1 names all five and R2 two; three planted reds red).

### 12. HIS MEN'S HEADS IN THE FOG. OPEN, NOT REPRODUCED. (K4 ghost)
- Seen once, sideways, a fresh start while he travelled: his men at the top edge of what he can see, their heads and chests static.
  Not reproduced in 64 frames on two glasses after. Likely cause: the depth cut (MAP_DEPTH) hiding him behind a tower whose pixels
  there are the fog. Picture: records/slop_hunt_map/12_his_mens_heads_in_the_fog_sideways_once.webp.

### 13. A WRECKED CAR THE SIZE OF A CITY BLOCK, ON THE ROOFTOPS. FOR MARKERS ONE. (K3 cannot be; scale)
- Phone upright, near the bowl at 80 percent in: the map's wreck marker drawn at a man's floor size sits over a block of towers, as big
  as the block. MARKERS ONE's remake ('at the map's own scale') covers it. Picture: records/slop_hunt_map/13_a_wreck_the_size_of_a_
  block_on_the_rooftops_upright.webp. The bus and the barricade markers by it the same family.

### 14. THE SPAGHETTI BOWL AT MID ZOOM READS AS A DARK SPIKY STAR. NOTED FOR THE BOWL'S LANE.
- Laptop at 55 percent in: the five-level interchange BOWL ONE rebuilt today shows as a small dark star at the crossing; closer in its
  decks read. Not touched (BOWL ONE's fresh art). Picture: records/slop_hunt_map/14_the_bowl_at_mid_zoom_a_dark_star_laptop.webp.

## ROUTED, NOT TOUCHED
- The map's markers (lairs, camps, flags, skulls, the tiny glyphs, the wreck and the bus at a man's size over the rooftops, find 13):
  FOR MARKERS ONE (ask row 1229).
- Carrying the Network's drone to the near town says CARTEL LIKES YOU (find 11): FOR CUSTOM ONE.
- The laptop's top bar (find 10): FOR WIDE TWO. The bowl's mid-zoom look (find 14): for the bowl's lane if he calls it.
- Roads outside the city and his party out there: FOR OUTSIDE ONE (ask row 1236).
- Words typed in and cards' length: FOR SAY LESS TWO; motion and transitions: FOR SMOOTH ONE and SMOOTH TWO.
- THE MAP SAYS LESS (gate) F1 is red since CUSTOM ONE's 12/15x changed townPlateText (its text check looks for the old one-line
  function): FOR CUSTOM ONE.

## BUILDS
- 12/15zp EVERY ROAD CARD HAS A MOUTH: find 11. Gate EVERY ROAD CARD HAS A MOUTH 6/0 (three planted reds red).
- 12/15zl A NAME STAYS BY ITS PLACE: finds 5 and 7; find 4 closed (the fog). Gate NOTHING STANDS IN ON THE MAP 10/0 on the phone
  upright, sideways and the laptop (four planted reds red on each).
- 12/15ze NOTHING STANDS IN ON THE MAP: finds 1 and 2. Gate NOTHING STANDS IN ON THE MAP 6/0 on the phone upright, sideways and the laptop (two planted reds red on each).
