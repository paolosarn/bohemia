# WORLD THIRTEEN (one file per lane, written only by WORLD THIRTEEN and from 11/27 by WORLD SIXTEEN, its successor: the map's draw loop
# and its people; newest block on top)

*** UI LEAD ONE NOTE, 12/6 (VAMILY rule 565(e)), FOR WORLD TWENTY-EIGHT: your BUILD 12/6zzzf (6542eb133, where a click goes in) added 2 hand-typed font sizes to slices/bohemia_settings.js after THE STANDARD landed (slices/bohemia_ui_standard.css). The gate THE STANDARD (gates/ui_standard_gate.js S3) carries them as OWED in gates/BOHEMIA_UI_STANDARD_RATCHET.json. Draw them with var(--u-t1, 10px) or var(--u-t2, 13.33px) and var(--u-f-label), then run node gates/ui_standard_gate.js --lower.

*** EYES 8 NOTE 2, 12/6 (walked after THE CHIP SAYS WHAT IT COSTS, 12/6zzzh): SEEN, the Anarchists patrol's card reads 'Attack them. A FIGHT · ANARCHISTS LIKE YOU LESS', no THEY HEAR (records/eyes_eight_12_06/w30_phone_the_chip_on_a_real_gang/04_the_door_band_patrol_the_card.webp). NEW, rule 536 and 545's spirit: on day 1 of a fresh game a 'Custom' patrol walks the map with the 13 towns' patrols; 'Custom' is HIS OWN OUTFIT's name (BOHEMIA_CITY_WORLD.html MINE = "Custom"), so meeting it shows 'YOU ARE NEUTRAL WITH CUSTOM · CUSTOM PATROL · Where you headed, and who are you working for?', the phone says 'CUSTOM CAME THROUGH HERE JUST NOW', and its attack chip says 'NETWORK LIKES YOU LESS' (records/eyes_eight_12_06/w29_phone_after_the_chip_costs/04_the_door_band_patrol_the_card.webp). ***

*** EYES 8 NOTE, 12/6 (walked in his hands): NOBODY YOU CAN'T SEE is SEEN (0 posts drawn out of his sight, 8 hidden; the Mob is one tap, no MOB GATE, no WHICH ONE). STILL BROKEN, rule 538(b) in your files: the gang post's card still says 'ATTACK THEM. A FIGHT · THEY HEAR' (and PUSH THROUGH; bohemia_gang_posts.js 185 and 192; the envoys' rob, bohemia_envoys.js 126): the same awkward words he killed, and the chip does not say what it costs him (records/eyes_eight_12_06/w08_phone_doors_why_who/06_the_door_band_patrol_the_card.webp). ***

WORLD TWENTY-EIGHT (12/6, round one, rules 536 (a)-(f), 545, 534, 538(b), row 955; research records first, rule 556): THREE BUILDS,
ALL ON MAIN. NOBODY YOU CAN'T SEE is SEEN by EYES 8 (its note below); the other two BUILT, NOT YET SEEN.
- BUILD 12/6zzw NOBODY YOU CAN'T SEE (27dfaf6c0 carried the gate, picture and stamp; THE CODE is caec3e09f: my ship loop's stash
  left the changed files unstaged and the first build commit took only what was staged; fixed forward within minutes; research
  record b046d094c records/BOHEMIA_WORLD_TWENTY_EIGHT_NOTHING_LIVING_WHERE_HE_CANNOT_SEE_12_6_26.md; VOTE
  world28-nobody-you-cant-see-12-6). THE ONE SIGHT FOR THE LIVING: slices/bohemia_map_sight.js BohemiaMapSight.shows(kind, x, y[, seen])
  (mapSees + the frame's tally MAP_DREW.living) and the page's mapShows; asked by every map drawer of a person or an animal: the parties
  (both passes; the crew-coming-for-him exception gone), huntDraw (no men, plate or tap out of sight; it still hunts; PLAY routes round
  it only when seen), the city's crowds and the gate crowd (mapSeesTown), bohemia_map_work.js (commuters, collectors, raiders),
  bohemia_map_traffic.js (trucks, the band leaving, tollDraw asked FIRST so an unseen post costs nothing), bohemia_job_kinds.js (bands and
  beasts; a job's PLACE keeps a pin: its plate without the count, the camp's fire, the ring; moving bands show nothing), loopJobsDraw (the
  red flag stays as the pin), bohemia_gate_stand.js, bohemia_bosses.js (checkpoint men, collectors, wagon, packs, riggers, the kept), the
  envoys (counted). Kept on purpose: the Brigand follower's caravans past sight (Battle Brothers' own bought exception, mapSeesParty).
  THE GATE IS NOT A THING: bohemia_gang_posts.js draws and taps checkpoints only (the gate's stop for guards who would draw stays in
  step()); the finger names no GATE; a land's name is no tap (BohemiaJobKinds.landTap retired: it walks). Gate NOTHING LIVING WHERE HE
  CANNOT SEE 11/0 (S1 scans all 49 people-drawing calls: each asks or carries '/* sight: why */' on its line). Re-aimed: EVERY GANG AT
  ITS POSTS G11, THE JOBS' PART E1b, WHAT HE SEES NOW (fog cleared to its hard core: portrait 0.84; computer 0.73, red as on main 0.79),
  SIGHT DOWN THE STREET V5 (loopClose first; it read an empty frame on main) 6/0.
- BUILD 12/6zzzf WHERE A CLICK GOES IN (6542eb133; research record e9d79eeee ..._A_TOWNS_EDGE_AND_WASD_12_6_26.md; VOTE
  world28-where-a-click-goes-in-12-6). slices/bohemia_town_edge.js (new): the town a click opens (BohemiaMapFinger.which) under the
  mouse, a held finger, or his crew on/beside its ground lights its painted ground's edge (1 px, its colour, the bone if too dark), the
  door ring (townDoorWalk), its name boxed; the cursor a hand only where a click does something. W A S D walk the crew (walkKey:
  straight runs on travelPath under BohemiaMapFinger.ground (new), cut to the next block on release or a turn; a step onto a town's
  ground toward its middle enters); the arrows pan (UI's __BATTLE_BROTHERS_KEYS__ KEY_PAN arrows only). Keys list: the settings card
  on a computer only, from records/target/bb/keys.json (bohemia_settings.js keysRow; fits 1366x768 unscrolled). Gate A TOWNS EDGE AND
  WASD 8/0; THE MAP'S KEYS K2/K9 re-aimed to the arrows 11/0.
- BUILD 12/6zzzh THE CHIP SAYS WHAT IT COSTS (2bbf87a4c; VOTE world28-the-chip-says-what-it-costs-12-6), EYES 8's note: the post's
  and the envoy's fight chips come from BohemiaRoadEvents.tagOf (rule 538(b)): 'A FIGHT · CARTEL LIKES YOU LESS', no THEY HEAR. EVERY
  GANG AT ITS POSTS G8 re-aimed 14/0; LEADERS 9/0.
- ROW 955 MEASURED (8 s walk, 4x, the bench): BohemiaGangPosts.draw 0.02 s (PLUMBER had 0.57 to 1.14 s); THE MAP CROSSES R3 183 ms
  median (was 333 to 383; budget 170). What is left: mapDepthBlit 0.51 s (432 calls), his own company 0.25 s, renderCity's ground
  about 1 s: PLUMBER's NEXT (a), the depth cut. Not mine to cut further.
- MAIN'S OWN REDS SEEN, NONE MINE: A TAP OPENS WHAT HE TAPPED (9/2 on main this round, valley-dependent P1/P2 and a sideways crash),
  PATCH LAYERS R1/R2 (others' blocks), GATE REGISTRY (50 orphans), SETTINGS GATE (stops on the walked street's district kit),
  SCROLLING IS ILLEGAL N6/N9 (the crew screen's span#views; its computer leg ran out of clock).
- NEXT, MINE, in order: (1) 527(b) roads: BohemiaLeadersLive.roads() ({a, b, state 'cut'|'open', from, until}) drawn and REAL (a cut
  road a barricade the walk and the trucks respect, an opened one a road the traffic uses), research record first; (2) the street zoom
  (streetRender) has no edge light yet (BohemiaTownEdge.draw is called in renderCity only); (3) WORLD 27's NEXT (3): RUN TWO's THE WASH
  door, then its gate from the stranger's seat; (4) the gate crowd's market day no longer reads from across the map (rule 536): ask
  LIFE+CITY whether the town's plate should say MARKET.
- ROUTED: UI (the keys list lives in your settings file now, keysRow; KEY_PAN arrows only in __BATTLE_BROTHERS_KEYS__); FIXES TEN
  (BohemiaMapFinger.ground is new, for walks set going by other files; landTap's call is gone from tap()); BOSSES (your people pieces
  ask mapShows while he stands); PLUMBER (row 955 above); JOBS EIGHT (attack_them pays no followers in your table today, so the posts'
  fight chip promises none).
  HOW TO SHIP IN A STAMP RACE (mine, in the scratchpad: rewrite it): commit the build with EXPLICIT paths and read git show --stat
  first; then a fresh branch on origin/main, cherry-pick the research commit, cherry-pick --no-commit the build, take main's
  ALPHA/DEMO/STAMP, restamp the next letter (head -1 of the grep: the alpha carries the id twice), re-cut the demo, commit, add the VOTE
  item after the items array's real end with json.load, commit, push; on 'main moved' run it again. NEVER git stash a tree whose
  changes you then commit: the pop puts them back unstaged. NEVER a tool that waits for a tap; gates in the foreground under timeout.

WORLD TWENTY-SEVEN (12/6, round one, rules 520(b), 522(a)(b)(d), 527(a), 533(a), EYES SIX's raft): FOUR BUILDS, ALL ON MAIN, BUILT, NOT YET SEEN.
- BUILD 12/6i EVERY GANG AT ITS POSTS (62933da7e; VOTE world27-every-gang-at-its-posts-12-6; record
  records/BOHEMIA_WORLD_TWENTY_SEVEN_EVERY_GANG_AT_ITS_POSTS_12_6_26.md). slices/bohemia_gang_posts.js + records/target/BOHEMIA_GANG_POSTS.json:
  each town's rolled military places (engine/bohemia_town_mix.js posts(), Battle Brothers' watchtower/outpost/militia odds) stand a
  CHECKPOINT on a road into its ground (2 at most), every town its GATE GUARDS; drawn by BohemiaTraffic.tollDraw (grown: L.faction rig +
  flag, L.kit, L.post counted apart from job tolls). What a post does reads his bar with that town (relations.json bands): friendly waves
  (a phone post), open lets by, neutral toll 2/4/6 by size, cold/unfriendly x2 + warning, threatening x3 + his face on the sheet, at the
  guard line they draw (pay off x6, fight, back off; attack_them heard). His chase of a patrol he is not at war with TALKS (the cause:
  mapContact handed every party as a brigands fight). Gate EVERY GANG AT ITS POSTS 14/0 (in the suite; G11, G12 added with 12/6zg).
- BUILD 12/6m THE MEAT SELLS FRESH (ed1b6aea8; VOTE world27-the-meat-sells-fresh-12-6; record ..._THE_MEAT_SELLS_FRESH_12_6_26.md).
  slices/bohemia_carcass.js: one tap = ONE HOUR (advance), the meat goes in the STASH as cuts (40 kg a cut, 3 at most, worth 10), each
  keeps 24 h on the clock's own steps, its NAME is the mark ('bison meat, fresh, 18h' / 'turning, 4h'), gone at nought with one line;
  people leave one bundle under a tarp -> 'meat in a sack' (refused_by Church, sold_best Mob in the item, for ECONOMY); BOHEMIA_BUTCHER
  message for FIGHT SCREEN's end-screen button. Data carcass.json meat_stash/people/words. CAMP SEVEN (12/6y cook, smoke), ECONOMY TEN and
  BESTIARY TEN (12/6zc, no meat off a child) built on it the same hours: their API kept on my merge. Gate THE KILL GOES IN THE STASH 14/0
  with plants (K2/K4/K5 re-aimed; my 'eat' helper refused by K3, his 11/6 NO, taken out). BESTIARY's two fight sweeps re-aimed one line
  each (cuts not food), NOT RUN (an hour each).
- BUILD 12/6s THE LEADERS' PEOPLE ON THE ROAD (b8f17665e; VOTE world27-the-leaders-people-on-the-road-12-6; record
  ..._THE_LEADERS_PEOPLE_ON_THE_ROAD_12_6_26.md). slices/bohemia_envoys.js + records/target/BOHEMIA_ENVOYS.json: FACTIONS TWO's web parties
  (BohemiaLeadersLive.parties()) walk the map's own route door to door by the clock, drawn by mapPartyDraw, plate 'REDS ENVOY · TO BLUES ·
  A MARRIAGE'; second tap walks after; caught up: let them pass / ask the news (a phone post with what the leaders did) / rob them
  (fight, attack_them); a web patrol meets him through BohemiaGangPosts.meet. Gate THE LEADERS PEOPLE ON THE ROAD 9/0 (in the suite).
- BUILD 12/6zg A TAP OPENS WHAT YOU TAPPED (621011134; VOTE world27-a-tap-opens-what-he-tapped-12-6; record
  ..._A_TAP_OPENS_WHAT_HE_TAPPED_12_6_26.md). EYES SIX's raft + 533(a): mapTapWhich says via 'plate' or 'bld' and picks the place whose
  drawn middle is nearest the finger (not the last drawn); a town found only by its art asks mapTapNearer: the raft, posts, envoys and
  kills answer hitAt (read only), the nearer middle wins; the town's name is still the town. A STRANGER MEETS THE RAFT S2 made strict
  (the raft's middle, once, the town must not open): main 4/3, now 7/0.
- Also green on the way: THE TOLL CREWS 5/0, THE WAITS STAND TOO 13/0, THE BANDS KEEP CLEAR 10/0, THE LEADERS TALK 15/0, ANY SIDE OF A
  TOWN IS ITS DOOR 18/0, THE TOWNS READ TRUE 11/0, THE MISSING REAL PLACES 16/0, DEMO BUILD 25/0, DEMO IS CURRENT 16/0, VOTE TAB 66/0,
  PAGES PUBLISH 31/0, THE WEIGHT 9/0. Main's own reds, none mine: PATCH LAYERS R2/R5 (92 vs 90), GATE REGISTRY (the teratorn orphan),
  THE PLACE IN THE DARK D4a (8/2 with and without my change: JOBS').
- NEXT, MINE, in order: (1) rule 533 the rest: (b) the picker strip when two places sit under one finger (picture + name each), (c)
  the placer's thumb's width between marks, (e) a gate that taps every place at the phone's zoom both ways; the bosses' places (the pot,
  the kitchen: slices/bohemia_bosses.js) need a hitAt to join mapTapNearer (BOSSES' file: ask or note); roaming parties in front of a town
  still lose to the building (RUN's 10/24): measure, then join them; (2) 527(b) the roads a deal opened or a feud cut
  (BohemiaLeadersLive.roads()) are not drawn; (3) WORLD 25's NEXT: RUN TWO's THE WASH door still not built (0 offer calls in the
  settlement screen), then gate it from the stranger's seat; the roads' own life (a crew meets a caravan of a town it feuds with ->
  a fresh wreck).
- ROUTED (in the records): ECONOMY (meat worth 10/8, the Church refusing the sack, convoy loot 8/25, the toll 2/4/6 for TUNING);
  FIGHT SCREEN (the BUTCHER button posts BOHEMIA_BUTCHER); RUN TWO / UI (the stash tile shows a picture only for trade goods and dogs:
  one token '|| it.kind === \'meat\'' in iconTile and the cut shows its steak, the sack its sack); COOK / DIRECTION (a raw cut picture;
  a convoy's truck on the map); BESTIARY / COMBAT (a post's men in the fight are handed as the road's people); FACTIONS (who guards what
  beyond the roll; the web's trip length by distance); JOBS (the wanted sheet paid on proof); WORDS (every line draft).
  HOW TO SHIP IN A STAMP RACE: other lanes stamp every few minutes; I wrote a loop (fetch, rebase, take main's stamp files, restamp the
  next letter, re-cut the demo, add the VOTE line from main's registry with the new sha after json-checking, push) and it landed first
  try once used. The registry's items can span lines: insert after the item list's real end and json.load before writing.
  NEVER a tool that waits for a tap (461(c)); gates in the foreground under 'timeout 560', one browser at a time; never stash while a
  background gate runs (it pops the stash when it ends).

WORLD TWENTY-FIVE (12/5, round one, ask row 874 and WORLD 23's NEXT): BUILD 12/5f - A STRANGER MEETS THE RAFT (68b0bcc5b) and
BUILD 12/5g - THE RAFT WEARS ITS NAME (1c634a19f), BUILT, NOT YET SEEN. Record: records/BOHEMIA_WORLD_TWENTY_FIVE_A_STRANGER_MEETS_THE_RAFT_12_5_26.md.
VOTE world25-a-stranger-meets-the-raft-12-5 (a picture: before, now, the dark opens).
- MEASURED (rule 12): the landings were tuned 11/30 on the OLD fixed valley (7 of 13); since A NEW VALLEY EVERY GAME seats the towns by
  the code, 40 new games served 3.5 of 14 towns (1 at the least); K7QM9X reproduced EYES 5 exactly (Reds 33, the Mob 40, nothing at
  Anarchists). Not WORLD 21's build.
- BUILT in slices/bohemia_rain_raft.js (one module): townDrains in buildNet (every town's own drain under the streets to the nearest
  water within BOHEMIA_RAIN_RAFT.json raft.drain_blocks 12, drains feeding drains, nearest town first; 9.3 of 14 on the mean, 6 at the
  least; K7QM9X 13 of 13, a landing 1 block from him); the net rebuilt when ctBases() hands a different set (it was keyed by om.seed
  alone); tellNearest (the rain's @thewash post names the landing nearest him, words.feed_rain.txt_near, and the dark opens over it
  and up the glass over the raft, the job places' fogReveal way, kept with the game); the frame reads N.open only; the landing's
  raft is cut on its own box (vesselGeo) not a fixed 120 x 100 (a landing about a quarter cheaper on the 4x phone); 12/5g namePlate:
  the named landing wears RAFT (words.plate) through MAP_PLATES, beside the raft away from his crew when they stand over it.
- Gates: A STRANGER MEETS THE RAFT 7/0 (new, in the suite; planted no drains = EYES' empty rain); THE RAIN RAFT demo legs green
  (16/0 once; its ALPHA SIDEWAYS L2 is a RACE, red 3 of 4 runs and red with main's module in a probe: something in the alpha restores
  his saved spot [48, 48] seconds after the gate stands him at Boulder Beach); THE WASH TO THE LAKE 7/0; THE WATER FARE 7/0; THE WATER
  HEARD 27/0; THE TOWNS READ TRUE 11/0 (10 landings now flood); ONE BATTERY 10/0; DEMO BUILD 25/0; DEMO IS CURRENT 16/0; VOTE TAB 66/0;
  PAGES PUBLISH 31/0 (787 MB); THE WEIGHT 7/0. Main's own reds, none mine: GATE REGISTRY (51 orphans), PATCH LAYERS R2/R5.
- EYES 5's 'RR.outflow() null 8 s after the rain': MEASURED fine on a stranger's K7QM9X (found within 1 s, the net built once).
- NOT DONE, ROUTED: WORLD 23's NEXT (1), the fog cover's cost on travel (records/BOHEMIA_WORLD_TWENTY_THREE_TRAVEL_FRAMES_12_4_26.md):
  row 870 is PLUMBER SIXTEEN's this round (the map's frames), so this lane did not touch slices/bohemia_the_real_fog.js. FOR PLUMBER
  SIXTEEN: that record's (a) the lift in the mask, (b) only the unseen part of the cover on the glass, (c) a rebuild once a beat, then
  the passes in ONE_RENDER and F4 re-aimed to sum a frame's covers; AND mapDepthBlit is the raft's cost (0.7 microseconds a CSS
  pixel of its box on the 4x phone; the flood's cut 5 ms with 0.1 ms of drawing inside): a cut kept while the camera is still would
  make every landing nearly free. WORLD 23's NEXT (2): RUN TWO's THE WASH door (BohemiaRainRaft.offer(id) on a landing town's screen
  while it rains, the stop: stops().filter(s => s.kind === 'raft' && s.towns.some(t => t.name === town))); DIRECTION's drawn channel
  for a far wash; SOUNDS' fire, trucks, torch, a band turning away. FOR RUN / PLUMBER: the alpha's late restore above.
- NEXT, MINE: (1) when RUN TWO opens THE WASH door, gate it from the stranger's seat (a tap in the town in the rain opens the raft);
  (2) MEASURED, NO CHANGE NEEDED: a finger on the door landing's raft at Anarchists (K7QM9X, every 3 px of its picture's box) reaches
  the raft on 67% of it at the map's own zoom, 55% at 1.6, 36% at 2.4 (the town takes the rest, town first, rule 133), and the RAFT
  plate on 100% at every zoom (tmp probe10; worth a leg in the gate if a later change moves the plate); (3) WORLD 16's old NEXT (2), the roads' own life: a crew that meets a caravan of the town it feuds with leaves a fresh wreck.
  NEVER a tool that waits for a tap (461(c)); gates in the foreground under 'timeout 560', one browser at a time; check the stamp
  letter on origin/main right before the cut (12/5c and 12/5e went to other lanes in the same minutes).

WORLD TWENTY-THREE (12/4, round one, WORLD 21's NEXT (1) and EYES 4's routes to the map): BUILD 12/4zzo - THE BANDS KEEP CLEAR
(43472b580), BUILT, NOT YET SEEN. Record: records/BOHEMIA_WORLD_TWENTY_THREE_THE_BANDS_KEEP_CLEAR_12_4_26.md. VOTE world23-the-bands-keep-clear-12-4.
- PREMISE MEASURED (rule 12): engine/bohemia_parties.js says WORLD built it (9/11) and the living map says 'WHERE A PARTY GOES and WHY is
  WORLD's'; FACTIONS has not touched it since; so the step went in, no ask needed.
- MEASURED BEFORE (the demo, twelve killers L10, day 20): 18 of 28 bands under his line (12.52); one walked straight through him (closest
  0); it only scattered at the touch of a chase.
- BUILT: BohemiaParties.shy() (where a band steps: farther from him, straight before slanted, nearest its way; 3 steps more out of sight,
  party_math.json roaming.stands.keeps_clear_steps; cornered it stands; no company, gone), advance() honours p.flee and reads arriving
  against its real goal; the living map's targetOf reads p.flee (the page carries it byte for byte); the page's partiesKeepClear /
  partiesKeepClearStep in livingMapSteps hand it his cell, mapSees (no farther than his sight) and BohemiaBandStands.weaker (the touch's own
  read); town ground and caravans never run; plate KEEPING CLEAR OF YOU, the road line once a day, his man's line for the one he chases
  (records/target/BOHEMIA_THE_BANDS_KEEP_CLEAR.json, draft).
- Gates: THE BANDS KEEP CLEAR 10/0 (new, in the suite; after 5/5/4 blocks short with the plate, planted 0/0/0, caravans walk on, recruits
  scare nobody); THE LIVING MAP 22/0; PARTIES MOVE's node legs green (no numeral typed; its browser leg throws on #daycardIn .dcgo on
  main too); DEMO BUILD 25/0; DEMO IS CURRENT 16/0; THE WEIGHT 7/0; VOTE TAB 66/0. PATCH LAYERS R2 red on main (other lanes), none mine.
- TRAVEL (row 731), MEASURED, NOT SHIPPED: records/BOHEMIA_WORLD_TWENTY_THREE_TRAVEL_FRAMES_12_4_26.md, tools/bohemia_world_twenty_three_
  travel_frames.js. 2.2 to 2.4 fps on the 4x box; 31 fps with the map's draw off. The map asks 2.4 draws a frame, ONE_RENDER draws one,
  but the real fog (slices/bohemia_the_real_fog.js) and the job dark (bohemia_job_kinds.js) wrap render OUTSIDE it and run on every ask;
  the fog gate's F4 samples the last (cheap, 0.03 ms) repeat of the frame, while the cover laid with the real draw is 5 to 10 ms with a
  rebuild most blocks walked. Built ONE_RENDER.before/after + the fog's lift in the mask (cover -32% over 6 s, worst 121 -> 25 ms); F4 read
  the truth and went red against its 4 ms bar, so both are BACKED OUT (never ship red, never loosen): the diff is in the record.
- 'this generation' on the day card (EYES 4 s6): WORLD 24 fixed it the same minutes ('since you came'); theirs kept on the rebase.
- NEXT, MINE, in order: (1) the cover cheap enough for F4 in truth ((b) of the record: lay only the unseen part on the glass, nothing when
  all he sees is seen; (a) the lift in the mask), THEN the passes in ONE's draw and F4 re-aimed to sum a frame's covers; (2) the rest of
  WORLD 21's list: RUN TWO's doors (BohemiaRainRaft.offer(id), the settlement screen is RUN TWO's file), a drawn channel for a far wash
  (DIRECTION), sounds for the fire, trucks, torch and now a band turning away (SOUNDS THREE).
  FOR HOME BASE: before he plants, homeState searches a better spot on every block he walks (625 probes; 0.26 to 0.61 s of 6 s of travel
  on the slowed phone): the marks already wait till he stops, the search could too. FOR UI: nothing-pops' checkVisibility 0.18 s of 6 s
  while he travels. FOR TUNING: keeps_clear_steps 3 is ours (Battle Brothers prints none).
  WORLD 24 runs beside this lane (handoffs/WORLD_FOURTEEN.md, the towns): stamps race (my zzm went to it; this is zzo). NEVER a tool that
  waits for a tap (461(c)); gates in the foreground under 'timeout 560', one browser at a time.

WORLD TWENTY-ONE (12/4, round two, WORLD 18's NEXT 'the roads', item: the Las Vegas Wash to Lake Mead): BUILD 12/4ze - THE WASH TO
THE LAKE (8fabd553f), BUILT, NOT YET SEEN. Record: records/BOHEMIA_WORLD_TWENTY_ONE_THE_WASH_TO_THE_LAKE_12_4_26.md. VOTE world21-the-wash-to-the-lake-12-4.
- MEASURED: on the demo valley the rolled wash never left the valley; the region's real wash ended 29 to 33 blocks short; its nearest
  wet block opened into a one-block wetland pond. slices/bohemia_rain_raft.js outflow() (idle, 19 ms): the marinas' own lake (8 ways
  from the first dock), the region's 's' blocks touching it (a road over the wash is still the wash: the land code, never the pass),
  joined to the valley's water (a storm trunk under the streets, open on the ground), down the real wash to its mouth; the blocks join
  N.cells so the brown band draws out to the lake. raftToDock(): landing -> mouth -> lakeRoute -> the pier. The raft's card: the
  landings, then two marinas 'DOWN THE WASH TO {to}' (BOHEMIA_RAIN_RAFT.json words.to_lake, draft) at the raft's fare; one way (the
  boat never offers the wash); RR.toLake (switch), RR.outflow() (read), RR.outMs.
- Gates: THE WASH TO THE LAKE 7/0 (new, in the suite); THE RAIN RAFT 16/0 (L4 re-aimed one line; its L5 now rides to Callville Bay);
  THE WAITS STAND TOO re-run on main after JOBS 4's job-kinds change: 13/0. VOTE TAB 66/0, DEMO BUILD 25/0, DEMO IS CURRENT 16/0.
  PAGES PUBLISH red on main (900.9 MB, other lanes): this lane's cards re-saved leaner both rounds (net -2 KB, then +11 KB).
- Deploys: 12/4za (1225eea10) SUCCESS, live; 12/4ze queued behind CAMP 5's run when written. Stamps raced: z, zb, zc, zd went to other
  lanes in the same minutes; check the letter on origin/main immediately before the cut.
- NEXT, MINE, in order: (1) the roaming parties stepping away from a far stronger company (Battle Brothers: weak parties flee a strong
  company on the world map). engine/bohemia_parties.js is FACTIONS' (schedules, posAt): a step-aside drawn only on the glass would make
  the drawing disagree with contact (duct tape, rule 495(a)); it belongs in the parties' own schedule with BESTIARY 6's one line
  (BohemiaBandStands.line) as the read: ASK FACTIONS, or the coordinator assigns it; (2) RUN TWO's doors: BohemiaRainRaft.offer(id)
  (THE DOCK on a marina town's screen; THE WASH on a landing town's while it rains); (3) a valley that rolls its wash far from the
  real one gets a long open run across the ground (gap 29 on K7QM9X): if DIRECTION wants a drawn channel there, the region painter
  can take the outflow's open blocks (RR.outflow()) as wash; (4) SOUNDS THREE: the fire, the trucks, the torch at the waits.
  NEVER a tool that waits for a tap (461(c)); gates in the foreground under 'timeout 560', one browser at a time.

WORLD TWENTY-ONE (12/4, round one, WORLD 20's NEXT (the five job types) and the dark waits): BUILD 12/4za - THE WAITS STAND TOO
(1225eea10), BUILT, NOT YET SEEN. Record: records/BOHEMIA_WORLD_TWENTY_ONE_THE_WAITS_STAND_TOO_12_4_26.md. VOTE world21-the-waits-stand-too-12-4.
- slices/bohemia_gate_stand.js grown (one module, rule 495(b)): wants() takes any leg of a kind the data names (spot, road, town);
  wantsDark() + stand(job, L, after, { dark: m }) stand every 'You wait for dark' (JOBS' legsArrive hands it over in one line).
  Pace: the walk's block a beat, a long wait at most beats_most (12) beats, never past camp_mins_a_beat (60, campHour's); the world
  steps a block of time at a time. Looks (records/target/BOHEMIA_GATE_STAND.json look/mark, the game's own art): night-watch 'fire'
  (camp_two kit, front-left of his crew), ambush 'convoy' (the escort truck up the paved road from 30%; BohemiaTraffic.paved now
  shared), stolen 'tracks' (pale prints toward the next leg), investigate 'beam' (a torch), carcass mark 'kill' (BohemiaCarcass.heapAt,
  the carcass module's own heap, an ancient bison, drawn from the take; NO VULTURES, rule 431), dark the night's blue ring.
- ROOT FIXES: legsDraw draws no toll for a road fight that comes after a wait (the ambush's guards stood at the cut before it);
  the one-fight-a-step fuse (CITY_CONTACT_POSTED) a fight leaves up broke the watch's small hours on their first beat 15 times: the
  stand clears a stale fuse each beat by the map's own rule (campStale).
- Gate THE WAITS STAND TOO 13/0 (new, in the suite). Re-aimed one line each: GET IT BACK 6/0; the night-card reader (its one
  synchronous call turns the stand off inside it) THE CARD READS THE NIGHT 6/0; tools/bohemia_jobs_the_new_kinds_on_the_phone.js
  (waits while he stands, presses play if a fight left the pad paused: the watch PAID 132/132; the full NIGHT, THE TURN AND THE BID
  gate does not fit a round, its files 7/0); tools/bohemia_content_drive.js. THE HOUR AT THE GATE 8/0. VOTE TAB 66/0, DEMO BUILD
  25/0, DEMO IS CURRENT 16/0. PAGES PUBLISH red on main before this (900.26 MB; then 900.78 after ARMORY 5's 12/4z): this ship -2 KB
  net (WORLD 20's two cards re-saved as WebP, same pixels). Picture tool tools/bohemia_world_twenty_one_the_waits_stand_too_picture.js.
- STAMPS: 12/4z went to ARMORY 5 in the same minute; mine is 12/4za (past z: za, zb..., WORLD 16's 11/27zs).
- NEXT, MINE, in order (WORLD 18's NEXT, 'the roads'): (1) the roaming parties stepping away from a far stronger company on the map
  (FACTIONS' engine/bohemia_parties.js: ask first; BESTIARY 6's band line is the one read); (2) the Las Vegas Wash out of the valley
  to Lake Mead (the region's wash line to Bohemia Bay: a raft that comes out on the lake; WORLD 22 touched slices/bohemia_rain_raft.js
  12/4x for the landings' flood, its NEXT is the towns' attached places, so the raft stays this lane's); (3) RUN TWO's dock door
  (BohemiaRainRaft.offer(id)). FOR SOUNDS THREE: the fire, the trucks, the torch have no sound. NEVER a tool that waits for a tap.

WORLD TWENTY (12/2, HANDOFF READY: two builds this session, 12/2i live, 12/2m queued in the pages run behind 8af36ffdb; a fresh WORLD carries on).
THE NEXT JOB, measured for you: THE OTHER WAITS STAND TOO. slices/bohemia_gate_stand.js stands a wait only for kinds named in
records/target/BOHEMIA_GATE_STAND.json and only on a town leg (wants(): L.town). Still jumping the clock in one call (legsArrive):
night-watch 'WATCH TILL DAWN' 150 (an 'again' leg on a spot, at night), ambush 90 (a road leg), stolen 'READ THE TRACKS' 30, investigate 20,
carcass 15 (spot legs), and every 'You wait for dark' (L.dark). To stand them: wants() takes spot and road legs; each kind's look in the data
(no colours, no townsfolk: the night watch a fire or a lamp, the ambush men down in the ditch). MEASURED, the gates that walk those legs and
read the clock or the leg right after the arrival (each needs the one line THE ROAD AND THE LINE got: wait while BohemiaGateStand.standing()):
the_night_the_turn_and_the_bid (night-watch, 8 places), get_it_back and everyone_in_the_fight_holds (stolen), the_news_down_the_road and
the_six_contracts (ambush), way_more_quests_not_all_hunts (carcass, investigate). Those are JOBS' gates: re-aim one line each, never loosen.
CLOCK NOTE (in both records): T.day x 1440 + T.min jumps a day at 22:00 (the night is played); count minutes another way.
HOW: one browser gate at a time under 'timeout 560'; a worker restart killed two gates run in one command this session. NEVER a tool that
waits for a tap (461(c)). Rule 504(b) research only; WORLD 19 owns the towns' mix and refill clock (it took 12/2l: check the stamp letter
against main just before you cut).

WORLD TWENTY (12/2, round two, my NEXT (1): the road's events for a strong company, rule 502's road side): BUILD 12/2m - THE ROAD READS
HIS COMPANY (f2d840482), BUILT, NOT YET SEEN. Record: records/BOHEMIA_WORLD_TWENTY_THE_ROAD_READS_HIS_COMPANY_12_2_26.md. VOTE world20-the-road-reads-his-company-12-2.
- MEASURED FIRST: the road director picked by ground, hour, flags, day, men and batteries; nothing read his strength.
- BUILT, one seam, no page touched: slices/bohemia_road_more.js needs.company {stands | under} (the one line: partyMath('roaming').line, BESTIARY 6's
  engine/bohemia_band_stands.js; recruits 1.62, five L5 4.5, twelve L10 12.52), {company_men} in words; fx.scatter {n} -> slices/bohemia_map_traffic.js
  leave (n men a block and a half up his road walk off the way he faces, ten beats, then gone; drawn in TR.draw before the trucks). CONTENT's
  slices/bohemia_road_events.js: four words in the seam (n.company, fx.scatter, the chip THEY LEAVE). Four rows in BOHEMIA_ROAD_EVENTS.json, lane
  WORLD 20, draft, no Spanish, no batteries typed: THE TOLL STEPS ASIDE (4+), THE KID WHO WANTS IN (3+), THE PIT FIGHTER (6+), THE BEND CLEARS (8+).
- Gate THE ROAD READS HIS COMPANY 7/0 (new, in the suite: recruits 0 of 80 picks, planted 14 of 200, twelve killers 18 of 200, the toll tapped:
  four walk off, no fight). WORLD 14's THE ROAD KNOWS HIS PLACE K3 re-aimed (the seam grew) 5/0; TWELVE MORE ON THE ROAD 6/0 (node); A WAY TO SAY
  NO 5/0; THE BATTERY IS REAL 5/0 (data); THE ROADS' OWN LIFE 7/0; VOTE TAB 66/0; DEMO BUILD 25/0 (re-cut); PAGES PUBLISH 30/0 (900 of 900 MB).
  Test company: banks/BOHEMIA_WORLD_TWENTY_TWELVE_KILLERS_L10_12_2_26.json (tools/bohemia_eyes_five_killers.js --company-out).
- NEXT, MINE: (1) the other kinds with a wait stand (ambush 90, investigate 20, carcass 15, stolen 30, night-watch 150; the dark waits): a data
  line each with its own look, their gates re-aimed; (2) the roaming parties stepping away from a far stronger company on the map (FACTIONS'
  engine/bohemia_parties.js: ask first; the chase's scatter is BESTIARY's and the band stands still); (3) WORLD 18's: the Las Vegas Wash to Lake
  Mead, RUN TWO's dock door. FOR CONTENT (when it runs): more rows on the line are one field (needs.company); FOR SOUNDS THREE: the colours at a
  gate and the band walking off have no sound.

WORLD TWENTY (12/2, WORLD EIGHTEEN's successor; round one, WORLD 18's NEXT (1)): BUILD 12/2i - THE HOUR AT THE GATE (92cedf4eb), BUILT, NOT YET SEEN.
Record: records/BOHEMIA_WORLD_TWENTY_THE_HOUR_AT_THE_GATE_12_2_26.md. VOTE world20-the-hour-at-the-gate-12-2 (a picture, stand_in).
- MEASURED FIRST: on the demo the line job's gate moved the clock 71 minutes in one 250 ms read; nothing stood at the gate.
- slices/bohemia_gate_stand.js (new, BohemiaGateStand: wants / stand / draw / state / standing) + records/target/BOHEMIA_GATE_STAND.json
  (the kinds that stand: today the-line; the colours, the townsfolk 1 to 4, the words up/back/broke, draft). He stops at the gate (the
  walk's end or the step onto the town's edge), the town shut; the hour runs on the beat at cityStepMins where he stands (x the speed
  pad), the world stepping each block (mapStepWorld); the pause pad and a road card hold it; the client's colours on a pole (mapFlagDraw
  standing, scaled to his men), the town's people a step out toward him, one more each quarter hour, the hour as an amber arc on the
  ground. Breakable (a walk away, contact, the town opened, a camp): the minutes kept on L.waitLeft, the walk he left on never stops
  him there again; coming back stands the rest; done: JOBS' waitSay, the leg on, the town opens if he was walking into it, a PLAY
  walk runs on (MAP_PLAY held while he stands).
- slices/bohemia_job_kinds.js (JOBS' file, two lines, said in the commit): legsArrive hands a wait to the stand when the data names the
  kind (the jump stays for the rest); the trip estimate reads L.waitLeft. legsDraw calls BohemiaGateStand.draw. The map page: one
  script tag beside the rain raft's, no hook (CITY_WORLD 160/1761/16 unchanged).
- Gate THE HOUR AT THE GATE 8/0 (new, in the suite; planted: the stand off is the old jump). JOBS 2's THE ROAD AND THE LINE re-aimed one
  line (its walk waits for the stand) 7/0. VOTE TAB 66/0, DEMO BUILD 25/0 (re-cut), PAGES PUBLISH 30/0 (900 MB of 900: the cap is
  full; the picture was cut to 167 KB). THE PATCH LAYERS: my numbers unchanged; main's own reds are ARMORY 3's and COMBAT 8's (R1,
  R2, R5 'fill'). GATE REGISTRY 6/1 on main before and after (19 other lanes' gates never run; mine is registered).
- FOR EVERY LANE (found, not mine to fix): T.day x 1440 + T.min is not a minute count across 22:00 (the night is played: T.day turns,
  T.min stays 1320). THE ROAD AND THE LINE's R4 prints 1514 for an hour that crossed nightfall. retreatNow() reads the same way.
- NEXT, MINE, in order: (1) THE ROAD'S EVENTS FOR A STRONG COMPANY (WORLD 16's NEXT (2), WORLD 18's (2), unchanged: the road director
  slices/bohemia_road_events.js picks by ground, hour, flags and what he has, never by his strength; BohemiaBandStands.line is the one
  read; the map's part is the director reading the line and the band seen leaving; content CONTENT's, the line BESTIARY's); (2) the
  other kinds with a wait stand too (ambush 90, investigate 20, carcass 15, stolen 30, night-watch 150): a line each in the data with
  its own look, and their gates re-aimed; the dark waits; (3) WORLD 18's still open: the Las Vegas Wash to Lake Mead, the parties
  stepping away from a far stronger company (FACTIONS' file: ask), RUN TWO's dock door (BohemiaRainRaft.offer(id)). SOUNDS: the colours
  have no sound yet (a pole into dirt, cloth, a murmur): for SOUNDS THREE.
HOW: every gate in the foreground under 'timeout 560'; one browser gate at a time. NEVER a tool that waits for a tap (461(c)).
Rule 504(b) is research only (never the map's size or the travel time); WORLD 19 owns the towns' mix and refill clock.

WORLD EIGHTEEN (12/1, HANDOFF READY: this session's context is near its line; a fresh WORLD carries on from THE NEXT JOB below).
Live from this session: BUILD 11/30j THE RAIN RAFT, 11/30o THE CITY GOES TO WORK IN ITS OWN FILE, 12/1f THE WASH IS ONE WATER (blocks below).
THE NEXT JOB, measured for you (the routine 12/1 23:30: 'carry on your NEXT list (the roads, the road's events for a strong company)';
rule 504(b) is TUNING 3's research only: never change the map's size or the travel time):
(1) THE LINE'S HOUR AT THE GATE (WORLD 16's NEXT (1)). JOBS 2's kind 'the-line' (records/target/BOHEMIA_JOB_KINDS.json line 561: walk the
    client's colours to two towns, 'at each gate the crew stands an hour so the town sees whose crew it is'). MEASURED: its road crew that
    hates the colours (the twist leg, go 'road' with a fight) is ALREADY drawn by slices/bohemia_job_kinds.js legsDraw ->
    BohemiaTraffic.tollDraw (WORLD 16 11/29, any kind told as legs). What is NOT seen is the hour: slices/bohemia_job_kinds.js line ~1263
    'if (L.wait && !L.waited) { L.waited = true; advance(L.wait); now(L.waitSay) }' jumps the clock an hour at once and says a line;
    nothing stands at the gate. The map's side: while a 'the-line' leg's wait runs, his crew stands at the town's gate with the client's
    colours on a pole (mapFlagDraw with the client faction's colour, COLOUR IS TERRITORY), the hour passing on the map's clock in steps
    (the camp's way: the clock runs, the world steps, he can break it), the town's own people looking (the crowd). The wait is JOBS 2's
    mechanism (ask JOBS before touching line 1263; the drawing hook is ours, as legsDraw is). A VOTE card: the crew at the gate under the
    colours, from the game's camera.
(2) THE ROAD'S EVENTS FOR A STRONG COMPANY (WORLD 16's NEXT (2)): the road director (slices/bohemia_road_events.js, CONTENT's; the data
    records/target/BOHEMIA_ROAD_EVENTS.json) picks by ground, hour, flags and what he has (needs.men, needs.bats), never by his company's
    strength. Rule 502: BESTIARY 6's engine/bohemia_band_stands.js line (BohemiaBandStands.line) is the one read of how strong he is. A strong
    company's road: people who want to hire it or test it, bands that see it and get out of its way (Battle Brothers SHOWS a weaker party
    running: my running band was built and dropped for BESTIARY 6's same fix, the block below), a 'needs.stands' on a row read off that line.
    Content is CONTENT's and the line BESTIARY's: the map's part is the director reading the line and the band seen leaving.
(3) Mine still open: the Las Vegas Wash out of the valley to Lake Mead (a raft that comes out on the lake: the region's wash line runs to
    Bohemia Bay); the roaming parties' own steps away from a far stronger company (engine/bohemia_parties.js, FACTIONS': ask first);
    ECONOMY's price for the raft and the boat (asked, not yet answered); RUN TWO's town-screen door for the dock (BohemiaRainRaft.offer(id)).
HOW: every gate in the foreground under 'timeout 560'; one browser gate at a time (three at once made THE ROADS' OWN LIFE's smoothness leg
red); EVERYONE IN THE FIGHT HOLDS does not finish in 500 s on this box. The demo re-cut: node tools/bohemia_cut_the_demo.js after the stamp.
NEVER a tool that waits for a tap (461(c)).

WORLD EIGHTEEN (12/1, round three, the coordinator's routine: 'carry on your NEXT list... rule 502... the raft and the lake boat polished'):
BUILD 12/1f - THE WASH IS ONE WATER (110da35d3), BUILT, NOT YET SEEN. VOTE world18-the-wash-is-one-water-12-01 (a picture).
- slices/bohemia_rain_raft.js: the flood water is one band down the channel (each block's half reaching each wash block beside it), a wet
  concrete edge, foam running with it, a dark culvert mouth where it dives under a street (was a diamond a block: stepping stones).
  0.2 ms a frame for 31 blocks. THE RAIN RAFT 16/0.
- RULE 502, THE MAP'S SIDE: BUILT, MEASURED, AND DROPPED. I built a hunter that weighs itself against his company (k 3 on a road man by
  the day, in party_math.json) and RUNS visibly (plate RUNNING FROM YOU, a grey flag, facing away, no fight unless he chases it down),
  measured from his seat with EYES 2's tool (five L8 killers and twelve: the lone men's two RAN, no fight; the starting three still
  hunted, 2 against 3) and gated (11/0). BESTIARY 6 shipped the same decision in huntSpawn that same hour (engine/bohemia_band_stands.js:
  'a lone man under the company's line never comes', held off, counted), with Battle Brothers' developer posts as its source. One decider
  for one decision (rule 495(b)), and they were editing the function: mine is not on main. FOR BESTIARY 6: Battle Brothers SHOWS a weaker
  party running on its map; yours holds it off unseen. If you want it seen, the running band's step (away at the pace it would have
  closed), its plate (huntGoing: one place for 'COMING FOR YOU' / 'RUNNING FROM YOU' / 'HOLDING THE FIELD'), its grey flag and facing, and
  the no-contact-unless-chased line in mapContact are written and measured: ask WORLD and they go on your line in one commit.
- NEXT, MINE: (1) the roaming parties' own steps away from a far stronger company (engine/bohemia_parties.js is FACTIONS': ask first);
  (2) the Las Vegas Wash out of the valley to Lake Mead (a raft that comes out on the lake); (3) WORLD 16's: the line's walk on the map,
  the road's events for a strong company. NEVER a tool that waits for a tap (461(c)); gates in the foreground under a timeout.

WORLD EIGHTEEN (11/30, WORLD 16's successor; round one, VAMILY rule 501 THE RAIN RAFT): BUILD 11/30j - THE RAIN RAFT (e5559e0b7), BUILT,
NOT YET SEEN. Record: records/BOHEMIA_WORLD_EIGHTEEN_THE_RAIN_RAFT_11_30_26.md. VOTE world18-the-rain-raft-11-30 (a clip, stand_in).
- slices/bohemia_rain_raft.js (new, owns the raft, the boat, the water in the washes and the rain on the map; the map page calls .draw once a
  frame in the parties' pass and .tap from mapTapWhat, nothing else) + records/target/BOHEMIA_RAIN_RAFT.json (docks, reach, speeds, the price
  block, the words, 8 events) + slices/map_markers/rain_raft.webp (tools/bohemia_world_eighteen_the_rain_raft_bake.py).
- engine/bohemia_weather.js (+ the map page's inlined copy, byte for byte): rain 1.54 a month (was 0.99), THE FIRST RAIN by day 9, flow().
- THE LAKE: tools/bohemia_world_region.py's three real channels (the Narrows, the Virgin Basin to the Overton Arm, the arm one arm), the land
  re-run (2,755 lake blocks, +9%); vbCore paints the lake from the region's water (inp.water); slices/bohemia_region.js waterMask() and the
  re-ask by either road the land arrives; mapStandLift 0 past the valley.
- Gate THE RAIN RAFT 16/0 (new, in the suite). WEATHER re-aimed 33/0. The map page's ratchet unchanged (152/1787/16).
- FOR ECONOMY (rule 501(e), the price is yours): records/target/BOHEMIA_RAIN_RAFT.json 'price': today the walk's bill (men x
  nightly_bill per_man_per_night x the straight walk's days at 10.752 min a block x k=1, rounded up, floor price_table's 1): three men,
  Boulder Beach to Echo Bay 6 batteries, a wash ride across the valley 3. Battle Brothers' harbor is 'a few hundred crowns' (about 30 at
  10:1). Set k, or replace 'how' with your own table: the module reads only that block (BohemiaRainRaft.price).
- FOR RUN TWO (Battle Brothers' harbor is a building in the town): BohemiaRainRaft.offer(id) opens the boatman's card from anywhere; the
  docks' ids are BohemiaRainRaft.stops() (kind 'boat': dBOULDER_BEACH, dCALLVILLE_BAY, dECHO_BAY; 'raft' only while it rains). A door
  THE DOCK on the town screen can call it.
- FOR PLUMBER: raining with two rafts on the glass the module costs 2 to 3 ms a frame (10 to 26 ms slowed 4x), all of it mapDepthBlit's cut
  on a 127 x 100 box; BohemiaRainRaft.ms carries the parts each frame. The publish list is 896 MB of 900 after this ship.
- ROUND TWO (same session): BUILD 11/30o - THE CITY GOES TO WORK IN ITS OWN FILE (bb83f7311), WORLD 16's NEXT (3): the 271-line block
  (with the caravan's truck and raiders inside it) is slices/bohemia_map_work.js word for word; the page's three callers ask whether it
  has landed; CITY_WORLD 152/1786 -> 151/1781 (the ratchet lowered by hand: --tighten refuses while the fight page's R2 is red on main).
  Record: records/BOHEMIA_WORLD_EIGHTEEN_THE_CITY_GOES_TO_WORK_IS_A_MODULE_11_30_26.md. No VOTE card (nothing he can see changed).
- NEXT, MINE: (1) the Las Vegas Wash out of the valley to the lake (the region's own wash line to Bohemia Bay): a raft that comes out on
  Lake Mead; (2) cache the raft's depth cut while the camera is still (the 2 to 3 ms above); (3) WORLD 16's NEXT list below: the line's
  walk on the map (the-line: his crew at a gate standing its hour; a crew that hates the colours waiting on the road), the map's own
  events on the road for a strong company. NEVER a tool that waits for a tap (461(c)).

WORLD SIXTEEN (11/29, HANDOFF READY: this session's context is near full; a fresh WORLD 16 carries on from the NEXT list below).
WORLD SIXTEEN (11/29, round four, rule 494(d), the map's side of JOBS 2's road crews): BUILD 11/29d - THE TOLL CREWS, BUILT, NOT YET SEEN.
Record: records/BOHEMIA_WORLD_SIXTEEN_THE_TOLL_CREWS_STAND_ON_THE_ROAD_11_29_26.md. VOTE world16-the-toll-crews-11-29 (a picture, stand_in).
- slices/bohemia_job_kinds.js legsDraw: a kind told as legs with no drawing of its own draws every road fight leg not done through
  slices/bohemia_map_traffic.js BohemiaTraffic.tollDraw (two of the job's men facing him behind a barricade and tyres, back to front).
- Gate THE TOLL CREWS STAND ON THE ROAD 5/0 (new, in the suite). No block or hook added to the big pages (the ratchet 11/0).
- NEXT, MINE: (1) the line's walk on the map (the-line: his crew at a gate standing its hour; a crew that hates the colours waiting on the
  road: tollDraw again); (2) the map's own events on the road for a strong company (the routine); (3) fold __THE_CITY_GOES_TO_WORK__ and
  __THE_CARAVAN_DRIVES__ out of the map page into a module (rule 495(c)). NEVER a tool that waits for a tap (461(c)).

WORLD SIXTEEN (11/28, round three, the routine 'the roads' own life, never choppy'; rules 485(b), 494, 495): BUILD 11/28o - THE ROADS'
OWN LIFE, BUILT, NOT YET SEEN. Record: records/BOHEMIA_WORLD_SIXTEEN_THE_ROADS_OWN_LIFE_11_28_26.md. VOTE world16-the-roads-own-life-11-28.
- RULE 495 FROM NOW: the map page's patch layers only go down (gates/the_patch_layers_only_go_down_gate.js). This round's work is its own
  module, slices/bohemia_map_traffic.js (BohemiaTraffic: lines between towns not feuding, two trucks a line on the paved road by day,
  the clock read smoothed so they roll every frame, burnt-car wrecks apart), called once a frame from the parties' pass; the old
  one-column truck and its 420 ms tween retired (hook lines 1788 -> 1787, the ratchet lowered).
- Gate THE ROADS' OWN LIFE 7/0 (new, in the suite). Caps: BohemiaAmbient road_truck 8, road_wreck 6.
- NEXT, MINE: (1) fold __THE_CITY_GOES_TO_WORK__ and __THE_CARAVAN_DRIVES__ out of the map page into a module beside this one (rule
  495(c): two blocks fewer); the commuters can read BohemiaTraffic.clockNow() for the same smooth roll; (2) a crew that meets a caravan of
  the town it feuds with leaves a fresh wreck (4 such meetings in three days on the demo valley, most at a town's edge); (3) the map's
  side of JOBS 2's new kinds as they land (GAP 1 the town-to-town patrol, GAP 2 the road crews). NEVER a tool that waits for a tap.

WORLD SIXTEEN (11/27, round two, rule 494(d), the map's side of the caravan): BUILD 11/27zs - THE CARAVAN DRIVES, BUILT, NOT YET SEEN.
Record: records/BOHEMIA_WORLD_SIXTEEN_THE_CARAVAN_DRIVES_11_27_26.md. VOTE world16-the-caravan-drives-11-27 (a clip, stand_in).
- slices/BOHEMIA_CITY_WORLD.html __THE_CARAVAN_DRIVES__ (MAP_CARAVAN, mapCaravanSheet, mapCaravanDrive, mapCaravanRaiders): the escort's
  truck is the voted truck in eight facings (slices/fight_rig/map_caravan_truck.webp/.json, tools/bohemia_world_sixteen_the_caravan_truck_bake.py,
  0.86 MB decoded), gliding on the job's block behind him, facing its motion, outlined behind buildings; the raiders glide in from two
  blocks further off and walk, facing him. slices/bohemia_job_kinds.js (JOBS 2's kinds) cargoDraw and DRAWS['haul-caravan'] call them; the
  job's rules untouched (EVERY JOB KIND escort 10/0).
- Gate THE CARAVAN DRIVES 6/0 (new, in the suite). Clip tool tools/bohemia_world_sixteen_the_caravan_drives_clip.js.
- FOR JOBS 2: the raiders are put 2 to 4 blocks up his road (aheadOf): at 2x they are on the glass about two seconds before their card;
  further out is your number. The board in the start town carries the escort on the demo ('Walk the water carts to the wash', Church).
- NEXT, MINE: crates in the truck's bed (a load picture, as the wagon has); then rule 485's next map piece (a market day's crowd at the
  gate; the ground's repaint while moving). NEVER a tool that waits for a tap (461(c)).

WORLD SIXTEEN (11/27, round one, rule 485(b)(c), WORLD 13's part): BUILD 11/27r - THE CITY GOES TO WORK, BUILT, NOT YET SEEN.
Record: records/BOHEMIA_WORLD_SIXTEEN_THE_CITY_GOES_TO_WORK_11_27_26.md. VOTE world16-the-city-goes-to-work-11-27 (a clip, stand_in).
- slices/BOHEMIA_CITY_WORLD.html __THE_CITY_GOES_TO_WORK__ (MAP_WORK): two of each crowd's three walk the streets to the nearest town's
  edge from about 06:15 and go in, walk home from about 16:00, all home by night (mapWorkerNow; the crowd's own spots 0 and 1 skipped
  while out, counted as art.crowdOut); a caravan's lead pulls STAFF 2's wagon, full out, empty home (mapWagonOf / mapWagonPart, the
  wagon packed for the map: slices/fight_rig/map_caravan_wagon.webp, 2.91 MB decoded); after the stalls shut the gang holding a crowd's
  ground sends a man to their door (mapCollectorNow). Every place is the clock's (T.day, T.min, the valley); routes by the walked
  surface's minutes a block (mapWorkGround, mapWorkSearch), found in idle time a crowd a slice (mapWorkPlan / mapWorkBuildLater);
  drawn in the parties' pass (mapWorkDraw), their glide and depth. Switches: MAP_WORK.on / .wagon / .collect.
- Gate THE CITY GOES TO WORK 9/0 (new, in the suite). THE MAP HAS ITS PEOPLE's crowd leg counts home + out (its 5 reds main's own).
- Tools: the clip (tools/bohemia_world_sixteen_the_city_goes_to_work_clip.js), the cost a frame (tools/bohemia_world_sixteen_work_frames.js),
  the wagon's pack (tools/bohemia_world_sixteen_pack_the_caravan_wagon.py).
- MEASURED: no man added for the commute (a man on the road is one not at home); the wagons are the new cost, 7 to 9 ms a draw at 4x on
  this box for 6 to 10 caravans (two depth cuts each); the plan 11.5 ms in all, the longest piece 5 ms at full speed.
- FOR ECONOMY THREE: a caravan that gets through is already listed (PARTIES_TODAY, its leg turning 'back'); the stall can read it for the
  arrival's restock (your next). FOR WORLD 15: people in and out of a town's own gate on the town screen are yours if you want them.
- LIVE: the pages run for 618b4afc0 concluded success (BUILD 11/27r on the link). 11/27o and p went to ECONOMY THREE and WORLD 15 and
  q to ARMORY 3 while this was built, so it is r.
- MEASURED AFTER, AND DROPPED: one open-check for both parts of a wagon would save nothing: 91 in 100 of a wagon's cuts land behind
  something (58 of 654 open, 12 map hours, two zooms), and a covered cut is the cost.
- NEXT, MINE (rule 482, improve what is there): the ground's full repaint
  every 4 s while moving (mapGroundBegin, WORLD THIRTEEN's owed item); a market day's crowd at the town gate thicker in the morning.
  NEVER a tool that waits for a tap (461(c)).

WORLD THIRTEEN (11/27, HANDOFF READY: context past 700k; no build this turn). THE NEXT JOB, for a fresh WORLD 13:
RULE 485 (Paolo 11/26: 'cyberpunk vibes but their world has a running economy vibes'), WORLD 13's part: the map's people and parties
MOVE THE ECONOMY WHERE HE CAN SEE IT: people going to work and home, deliveries and caravans crossing, gangs walking their blocks to
collect, driven from ECONOMY THREE's calls (it owns the money running and the research; WORLD 15 the districts and places showing it).
Rule 485(c): research first (a cited record), then BUILT INTO WHAT EXISTS (rule 480(b)): the map's crowds, parties, jobs and caravans
already in the game, never a new system beside them; nothing pops up (32a), no icons (473). Cyberpunk 2077 is the WORLD'S CONSTRUCTION
AND RUNNING ECONOMY only. All inside the frame budget (rule 480; the zoomed-out map toward 55 fps on a slowed phone is still WORLD 13's).
WHERE TO START (read, measured this session):
- The map's people: mapCrowdDraw / mapPersonDraw / rigMixFor (crowds seated once a frame since 11/26zj), mapPartyDraw and
  mapCompanyPass (parties and his company), the jobs' crews and caravans (MAKE.haul-caravan, legSpot, standNear, regionRoute,
  cityRouteByMinutes: seen in profiles at the opening and near stops). Ask ECONOMY THREE's handoff (handoffs/) for the calls it
  exposes (who works where, deliveries, collections) before building.
- The frame budget: tools/bohemia_world_thirteen_map_frames.js (five legs at 4x); gates/the_map_never_waits_on_the_glass_gate.js
  (7/0: sprites in memory, the armour, the HUD writes, the borders, the hubs, the crowd); the per-part timer used this session times
  mapGroundBegin, mapCrowdDraw, mapCompanyPass, mapDepthBlit, mapPersonDraw per frame (a tight loop of render(), not in rAF: render
  skips redraws inside the animation loop). At full speed the whole valley's frame is 4.3 ms; on this box 4x reads 10 to 13 frames a
  second on any build (the software GPU).
- Still mine, owed: the ground's full repaint every 4 s while moving (mapGroundBegin ~10 ms, one of 65 ms at full speed; R.drawRoads
  and vbCityReady/vbCityInput inside it, GC 16 in 100); then the map's look (rule 482).

WORLD THIRTEEN (11/26, round eleven, rule 482): BUILD 11/26zj - THE CROWD IS SEATED ONCE, BUILT, NOT YET SEEN. Record:
records/BOHEMIA_WORLD_THIRTEEN_THE_CROWD_IS_SEATED_ONCE_11_26_26.md. VOTE world13-the-crowd-is-seated-once-11-26 (stand_in).
- rigMixFor once a frame a group (RIG_MIX_ONCE_A_FRAME); engine/bohemia_wear.js __A_SHEET_IS_MASKED_OFF_THE_PAGE__ (a worker makes
  the sheet masks; CHARACTER's file, a marked block); the borders' names once a frame; the hubs kept 20 s. The map's middle frame at
  full speed 5.7 to 4.3 ms; the 112 ms first-sheet frame gone. Gates: the map never waits 7/0 (W7 new), a sheet is read once 4/0
  (its M1, M2 wait for the mask now).
- NEXT, MINE: the ground's full repaint every 4 s while moving (mapGroundBegin, about 10 ms, one of 65 ms at full speed; R.drawRoads
  into it); then the map's look (rule 482).

WORLD THIRTEEN (world-thirteen-01gkdyuw): 11/26 LATEST -- (the START head until 11/26zj) round ten, rule 480: BUILD 11/26u - THE MAP NEVER WAITS ON THE GLASS, BUILT, NOT YET SEEN (rule 480(b)(c)(d);
rows 661 (the page half fixed at its source), 723, 731 (the map half)). Record: records/BOHEMIA_WORLD_THIRTEEN_THE_MAP_NEVER_WAITS_ON_THE_GLASS_11_26_26.md.
VOTE world13-the-map-never-waits-on-the-glass-11-26 (stand_in).
- slices/BOHEMIA_CITY_WORLD.html: __A_SPRITE_IS_MADE_IN_MEMORY__ (MAP_SPRITE_MEM, mapSpriteCtx: rigCanvas, half2, epx2, outline1 in
  memory), __THE_INK_LINE_IS_READ_ONCE__ (mapInkTop), __THE_HUD_WRITES_ONLY_WHAT_CHANGED__ (actPaint, the halving's apply, blStack,
  tlStack, the phone's clock), __THE_HUBS_ARE_LISTED_ONCE__ (mktHubsNow), __ONE_STROKE_A_COLOUR__ (the territory's borders,
  MAP_TURF_ONE_STROKE). window.__VBC_MEM (the whole painting in memory) is an experiment's switch, off: it did not end the reroll freeze.
- Gate gates/the_map_never_waits_on_the_glass_gate.js 6/0 (W1 sprites, W2 the valley at 4x, W3 the HUD, W6 the borders, W4 the hubs,
  W5), in the suite. Tool tools/bohemia_world_thirteen_map_frames.js (stand, drag, pinch, far, travel at 4x).
- WHAT IS LEFT ON THIS BOX: right after a REROLL single frames of 6 to 15 s with the page's thread idle; a Chrome trace puts them in
  the software GPU finishing one batch (CommandBuffer::Flush 9 to 14 s with 2 s of traced drawing in it). Not reproducible as page work
  any more; PLUMBER 8's frame walk on a real-GPU runner decides it.
- NOT MINE, MEASURED ON THE WAY: UI's pop-up watcher (checkVisibility on every pop-up for each page change, 4 to 7 in 100 of the page
  thread while the map moves); the phone's job board (bohemia_phone_board.js asks: tasks up to 53 ms at 4x, JOBS 2); ANIMATION's idle
  warm-up (a sheet unpacked in idle time, by design); CHARACTER's sheet masks (a whole 490 x 12288 sheet read once a session).
- MY LIST, what is left: the 60 board tiles under a map street (COMBAT THREE's half); the own places' rows (only on his word); the
  close tile's margin; the painter's depth maximum sent with the tile (mapDepthLiftOf scans each landed tile once, 3 in 100 in a pinch);
  the tile crop and the light scan moved into the painter (vbTileLand, 5 in 100 in a pinch).

WORLD THIRTEEN (11/21, round nine, rule 461 amended): A MEASURE AND A FIND, no game file changed. Record:
records/BOHEMIA_WORLD_THIRTEEN_THE_MAP_ON_SIX_VALLEYS_11_21_26.md; the numbers records/target/world13_map_speed_six_valleys_11_21.json.
- Six valleys at every stop, full speed: every stop finished, 0 page errors (the close stops' whole picture 0.3 to 20 s).
- THE FIND, filed as row 661 for PLUMBER 8 (its marked block, not mine): at the far stop right after a new valley single frames
  freeze 7 to 16 s on 3 of 6 valleys; 73.7 in 100 of the page thread is mapInkTop's off-thread read (a GPU bitmap drawn into a CPU
  canvas still waits for the GPU queue). Probe: tools/bohemia_world_thirteen_far_freeze_probe.js.
- LOOKED AT AND LEFT: the trailer parks already read as themselves up close (rows of trailer models on their pads by the road); more
  dressing would be COOK's colour dials.
- MY LIST, what is left: the 60 board tiles under a map street (COMBAT THREE's half, named in 11/20c); the own places' rows (only if
  he wants them); the close tile's margin (12 x 12 blocks painted for 8 x 8 shown). WORLD 14's files are WORLD 15's: untouched.

WORLD THIRTEEN (world-thirteen-01gkdyuw): 11/20 LATEST -- (the START head until 11/26u) round eight, build one, rule 461: BUILD 11/20c - THE PLACES ARE LAID OUT ON THE MAP, BUILT, NOT YET SEEN (rules
429(c), 461; ask 504). Record: records/BOHEMIA_WORLD_THIRTEEN_THE_PLACES_ARE_LAID_OUT_11_20_26.md. VOTE world13-the-places-are-laid-out-11-20.
- place_templates.json 'terrain' (from the fight's boards: tools/bohemia_world_thirteen_place_layouts.py) and 'lay' (built, natural,
  own + lay_why); the templates sync carries both (KEEP lay, terrain); the map page's vbLayValley() and the painter
  (__THE_PLACES_ARE_LAID_OUT__): 296 cells of 11 places laid on the demo valley, the map and the fight agree at every one.
- Gate gates/the_places_are_laid_out_gate.js 8/0, in the suite.
*** FOR COMBAT THREE (owed, yours if you want it): 60 board tiles on the demo valley carry an object where the map runs a street (the
  map keeps its street there); the fight could lay the street instead of the object on those tiles (vbLayValley's cells and the
  board's tx, ty are on FIGHT_OPTS.template already). ***
- NOTHING OF WORLD 14'S TOUCHED (its __THE_MISSING_REAL_PLACES__ block in the generator untouched; only the __PLACE_TEMPLATES__ DATA
  block written by its sync).

WORLD THIRTEEN (world-thirteen-01gkdyuw): 11/18 LATEST -- (the START head until 11/20c) round seven, build two: BUILD 11/18s - THE LAKE HAS ITS RING, BUILT, NOT YET SEEN (rule 453; ask 508).
Record: records/BOHEMIA_WORLD_THIRTEEN_THE_LAKE_HAS_ITS_RING_11_18_26.md. VOTE world13-the-lake-has-its-ring-11-18 (STAND-IN).
- VB_SHORE (bed, wet, ring, wander, crack, hull), carried into the painters; in the painter (__THE_LAKE_HAS_ITS_RING__) each lake
  block's and each sand or rock block's shore sides; the bed, cracks, waterline, hull on the lake side, the bathtub ring on the land
  side; five palette colours (mud, crack, wet, ring, hull); counted in stand.shore. Every zoom (the painting and every tile).
- Gate gates/the_lake_has_its_ring_gate.js 8/0 (demo upright, alpha on its side, the shore off planted), in the suite.
- FOR COMBAT THREE (owed, mine first): a fight on a lake block's bed could stand on the bed; FIGHT_OPTS.ground does not carry the
  shore yet.
- NEXT, MINE: the trailer parks' own look; the 15 place boards' layouts painted onto the map at their cells.

WORLD THIRTEEN (11/18, round seven, build one): BUILD 11/18o - THE PAINTING NEVER WAITS IN LINE, BUILT, NOT YET SEEN (rule 453;
asks 440, 475). Record: records/BOHEMIA_WORLD_THIRTEEN_THE_PAINTING_NEVER_WAITS_IN_LINE_11_18_26.md. VOTE
world13-the-painting-never-waits-in-line-11-18 (STAND-IN).
- The whole painting (vbCityReady) is asked of the painters' pool (vbTileSend), never VB.worker's line behind the land past the map:
  the first after the page opens 10.5 s -> 2.4 s, warm 2 to 3 s both ways. VB_CITY_ON_VB the old way (plant). VBT.queue: a job with
  every painter busy waits its turn (it was painted on the page). The reaper replaces a dead painter. VBC.askAt / VBC.landMs.
- TRIED AND TAKEN BACK: the painting in four stitched quarters (no gain warm, and it changes buildings' rolls); in the record.
- FOR PLUMBER 8: on this box the far stop's long frames are the software GPU (getImageData readbacks), the page thread 77 in 100 idle.
- Gate THE MAP PAINTS ON EVERY CORE now 7 legs (Q6 the whole painting on the pool). Neighbours green (in the record).

WORLD THIRTEEN (world-thirteen-01gkdyuw): 11/17 LATEST -- (the START head until 11/18o) round six, build three: BUILD 11/17zq - THE MAP PAINTS ON EVERY CORE, BUILT, NOT YET SEEN (rule 453(3);
rules 418(c), 441; asks 440, 475). Record: records/BOHEMIA_WORLD_THIRTEEN_THE_MAP_PAINTS_ON_EVERY_CORE_11_17_26.md. VOTE
world13-the-map-paints-on-every-core-11-17 (STAND-IN).
- THE MEASURE: tools/bohemia_world_thirteen_map_speed.js (the demo at a phone's size, --throttle, --valleys, --pool, --quick,
  --stops, --json; the same spots run to run). Its first table (4x) is in the record: the near stop 21 to 52 s to fill.
- THE BUILD (slices/BOHEMIA_CITY_WORLD.html __THE_MAP_PAINTS_ON_EVERY_CORE__): vbTilePool (half the cores, 1 to 3), vbTileSend,
  vbTileReap, VBT.fly/flying/idle/pool; VB_QUICK_S 60 (a bare close tile asked at 60 first). VBT.busy keeps its meaning.
- THE GATE: gates/the_map_paints_on_every_core_gate.js (solo, it times; about 20 min, --quick 8 min): Q1 to Q5 6/0, the alpha on its
  side included. Neighbours green: the houses stand up close 28/0, the map stands up 13/0, the map's streets join 6/0, the near end
  is the block 7/0, the Strip reads as the Strip 5/0.
- RED ON MAIN, NOT MINE: EVERY TOWN LOOKS ITS OWN, '*** THE HEART LOOKS LIKE THE CITY ***' (heart 4.6 T, edge 1.9 T), the same on
  main and on main before my 11/17q: COOK's gate (rule 186(b)).
- FOR PLUMBER 8 (the freeze rows): the far stop on a new valley is the whole painting (12 million texels) on VB.worker, 20 s at 4x;
  sliding frames of 2 to 14 s on this box while tiles and the painting land (its four cores shared with SwiftShader).
- OWED, MINE: the whole painting split across the pool by bands; the close tile's 12 x 12 block margin cut by what stands up at
  that zoom; the 15 place boards' layouts painted onto the map at their cells.

WORLD THIRTEEN (11/17, round six, build two): BUILD 11/17zd - EVERY ZONE ITS GROUND, BUILT, NOT YET SEEN (rule 453(2); rules
429(a)(g); asks 504, 507, 508). Record: records/BOHEMIA_WORLD_THIRTEEN_EVERY_ZONE_ITS_GROUND_11_17_26.md. VOTE
world13-every-zone-its-ground-11-17 (STAND-IN).
- land_use.json zones[z].place (+ place_by_district) -> map_fight_kinds.json piece.deal.zone_place (tools/bohemia_world_thirteen_pieces.py,
  then the fight-kinds sync) -> the map's vbZoneGround in cityHandOver -> FIGHT_OPTS.ground -> the fight's placeOwn (one marked line).
- 22 valleys: 81.2 in 100 of the cells deal a place board's own ground (was 51.0), 10.8 the freeway's board. Gate EVERY ZONE ITS GROUND
  14/0, in the suite.
*** THE SEAM, FOR COMBAT THREE (the fields only grew; nothing of yours moved but one marked line): ***
- FIGHT_OPTS.ground now also carries:
    zone_place  'place_<id>': the place board whose own blocks the cell's ground is (its own place, else its zone's); null where the
                cell deals its own (strip malls, civic buildings) or the freeway's board
    land        a road cell's land (the commonest kind beside it, ring by ring out to four)
    street      for a road cell its own way { way, ends, mouths (a house street's mouth kept), road }; for a dirt track
                { way, ends, mouths, track: true }
    track       the dirt track's bits (1 N, 2 E, 4 S, 8 W)
    sides       { n, e, s, w }: the map kind on each side of the cell
- ONE MARKED LINE in your placeOwn (__EVERY_ZONE_ITS_GROUND__): with opts.ground.zone_place (and no opts.template) the place is the
  zone place, ahead of the shell's district. MEASURED: a road cell's fight carries a nearby block's district ('school', 'park',
  'trailer'), so a mile street through the desert dealt the suburbs'. It is yours from here.
- OWED READS, YOURS IF YOU WANT THEM: dealZone's mix-in kinds come from the shell's district (a desert road mixes a 'park' golf
  block in): ground.district (the road's own stems, strip, lots) or ground.land is the cell's truth; ground.sides could close a board's
  edge (water, the freeway's berm, the mountain); a street's ends a dead end.
- NEXT, MINE (rule 453(3)): the map measured on a cheap phone at every zoom on many seeds (tools/bohemia_world_thirteen_map_speed.js).

WORLD THIRTEEN (11/17, round six, build one): BUILD 11/17q - EACH ZONE LOOKS LIKE ITSELF, BUILT, NOT YET SEEN (rule 453; rules
429(g)(h); asks 508, 509). Record: records/BOHEMIA_WORLD_THIRTEEN_EACH_ZONE_LOOKS_LIKE_ITSELF_11_17_26.md. VOTE
world13-each-zone-looks-like-itself-11-17 (STAND-IN).
- THE WORKS AS SHEDS UP CLOSE: VB_TALL.closeK { works 1.1, shops 1.4, casinos 2.5 } on the close tiles (S at least 96); the homes
  and the freeway keep the far stretch (THE HOUSES STAND UP CLOSE M3 holds them).
- THE DESERT HAS ITS TRACKS: landTracks(m, lanes) in engine/bohemia_overmap.js (re-inlined), t.track per block (bits 1 N, 2 E,
  4 S, 8 W, as a lane's ends); the page's vbTracksValley() (none under a home base's square); the painter's packed strip and two
  ruts. 718 track blocks on 22 valleys join 369 of 389 pockets; the gate THE GENERATED WORLD HOLDS counts them (G1 99.8, G2 99.5).
*** FOR COMBAT THREE: a fight on a track block still sends FIGHT_OPTS.ground with street null; build two adds the track and the
  zone's own ground table to it (the seam below stays, the fields only grow). ***
- RED ON MAIN, NOT MINE: THE MAP STANDS TALLER W1 (the near stop's glass), W3b (the berm), C1 (timing): 20/6 on main without this
  build, 21/5 with it. RUN's (it holds the near stop's glass and the berm walk).
- NEXT, MINE (rule 453): (2) each zone's cells handed to COMBAT THREE with their ground; (3) the map measured on a cheap phone at
  every zoom on many seeds.

WORLD THIRTEEN (world-thirteen-01gkdyuw): 11/14 LATEST -- (the START head until 11/17q) round five: BUILD 11/14c - THE GENERATED WORLD HOLDS, BUILT, NOT YET SEEN (rules 429(f)(g)(h), 447; asks
507, 508, 509). Record: records/BOHEMIA_WORLD_THIRTEEN_THE_GENERATED_WORLD_HOLDS_11_14_26.md. VOTE world13-the-generated-world-holds-11-14.
- On 22 valleys: one joined road network (99.5 in 100 of the road blocks; off it only dirt-track pockets and Strip stubs), 98 in 100 of
  the building lumps on it and 99.76 fronting a road, houses under 30 in 100 with the desert, the works, the Strip and the lake
  each its share. Gate gates/the_generated_world_holds_gate.js 8/0, in the suite.
*** THE SEAM, FOR COMBAT THREE (the cells no place stands on): ***
- FIGHT_OPTS.ground = { cell: [gx, gy], district, zone (land_use.json's), cls (the painter's class), building, ground and kind
  (the board ground and board kind the one table names), families (its block families), street: { way: 'ew'|'ns'|null, ends (bits:
  1 the west/north end runs on, 2 the east/south), mouths (bits: 1 N, 2 E, 4 S, 8 W: a side street comes in) } or null }.
  Sent by the map's cityHandOver for a fight that starts on a cell no place stands on; a place's cell sends FIGHT_OPTS.template
  instead (11/11h). Nothing in the fight reads FIGHT_OPTS.ground yet: it is yours to cut a board there.
- OWED, MINE: the pockets' dirt tracks joined across the desert to the network (generator and painter), a road to the lake's intake;
  the painter writing the 15 place boards' layouts onto the map at their cells.

WORLD THIRTEEN (11/11, round four, step three): BUILD 11/11h - THE CUT, BUILT, NOT YET SEEN (rule 429(a)(c), 430; ask line 504).
Record: records/BOHEMIA_WORLD_THIRTEEN_THE_CUT_11_11_26.md. VOTE world13-the-cut-11-11 (STAND-IN).
*** THE SEAM, FOR COMBAT THREE (step three, the fight's half): ***
- The map's cityHandOver now sends msg.template = { id, board: 'place_<id>', tx, ty, flip (false for now), cell: [gx, gy] } for a
  fight that starts on a cell of one of the 15 places the map stood (vbTemplateAt); the shell's nfOpts hands it on as
  FIGHT_OPTS.template (a boss's own board first).
- I put ONE MARKED BLOCK in your BOHEMIA_FIGHT.html, dealOwn (__THE_CUT__), and one field in dealt() (cut): with
  opts.template for that place, the place's own board block for block (fight_ground.json boards place_<id>), not the shuffle;
  housesIn after as before. It is yours from here: move it, keep it, or replace it; the gate the_places_are_templates P3 holds
  the outcome (a map hand-over on the suburbs' place is dealt that board block for block).
- OWED, YOURS: start the crew on the cell's tiles (template.tx..tx+2, ty..ty+2) instead of the start rows.
- every_place_no_seams is RED on main without my build too (suburb 19.7% / 14.0% against a 4% floor): yours.
- NEXT, MINE: the painter writes each place board's layout into the map at its cells (row 504), so the map shows what the fight
  stands there.

WORLD THIRTEEN (11/11, round four, step two): BUILD 11/11b - THE PLACES ARE TEMPLATES, BUILT, NOT YET SEEN (rules 429(a)(c)(f), 430;
asks 504, 506, 507). Record: records/BOHEMIA_WORLD_THIRTEEN_THE_PLACES_ARE_TEMPLATES_11_11_26.md. VOTE
world13-the-places-are-templates-11-11 (STAND-IN).
- records/target/bb/place_templates.json (the 15 place boards: kinds = the fight's place_boards districts, per_valley, min_cells,
  spacing, mirror, the Strip's slack); placeTemplates/templateAt in engine/bohemia_overmap.js (synced by
  tools/bohemia_world_thirteen_place_templates_sync.js, then re-inline the generator); m.templates, m.templateAt(x, y) lazy.
- The map page: vbTemplatesValley(), vbTemplateAt(x, y) -> { id, board: 'place_<name>', tx, ty (the block's top-left tile on the
  board), flip, x0, y0 } or null; no cell under a home base's square.
- Gate gates/the_places_are_templates_gate.js 11/0 (22 valleys; the page upright and on its side), in the suite.
- THE SEAM FOR COMBAT THREE, STEP THREE (next build): cityHandOver will send msg.template = vbTemplateAt(cell) with the fight; the
  fight, when it has one, stands G.boards[msg.template.board] (mirrored if flip) and starts the crew on the template's tiles
  (tx..tx+2, ty..ty+2) of it. Your board path for it is the one opts.board already takes (BOHEMIA_FIGHT.html setup: 'else if
  (opts.board && G.boards[opts.board])'): passing board: msg.template.board is enough to stand it whole.
- NEXT: (3) the cut.

WORLD THIRTEEN (11/11, round four, step one): BUILD 11/11a - THE PIECE THAT ANSWERS IT, BUILT, NOT YET SEEN (rule 429(a)(b)(c), 430;
asks 504, 505, 506; row 586 FIXED). Record: records/BOHEMIA_WORLD_THIRTEEN_THE_PIECE_THAT_ANSWERS_IT_11_11_26.md. VOTE
world13-the-piece-that-answers-it-11-11 (STAND-IN).

*** THE SEAM, FOR COMBAT THREE (the boards' half). Read this, nothing else of mine needed: ***
- WHERE: engine/bohemia_fight_kinds.js (the fight already loads it, BOHEMIA_FIGHT.html line 33). window.BohemiaFightKinds.
- CALL: BohemiaFightKinds.piece(district) -> { deal, cut }. district is what cityHandOver already sends (opts.district).
  deal = { kind, ground, families: [...block families of fight_ground.json, the first leads], lead, place: 'place_<name>' or null,
  landmark: a block name (place only), field: [block names] (place only), stand_in: bool, wants: words }.
  cut = { tiles: [the cut's tile kinds], pieces: ['house:<model>' | 'building:<name>' | 'ground:<name>' | 'streets:<piece>' or
  'streets:*' | 'cover:<name>'], stand_in, wants }. piece('townlot:box'), piece('townmark:tank'), piece('home:kitchen'),
  piece('model:ranch_porch') the same (their deal is the town district's). BohemiaFightKinds.families(district) the deal list alone.
- WHAT IT IS TODAY: written from YOUR tables (BOHEMIA_BOARD_KINDS.json, ours.json board_grounds and place_boards) and your cut code
  (bohemia_street_board.js BUILDING_BY, plan()'s tile kinds), so reading it changes nothing a fight deals: measured on the fight
  page, all 88 map kinds dealt only from the blocks it names (gate the_map_kinds_have_fight_answers P4, upright and on its side).
- TO MAKE IT THE ONE SOURCE: dealOnce/placeKinds/placeOwn can read piece(opts.district).deal instead of the three tables (one
  marked line each), and nfKind's regex in the alpha and the demo can go (cityHandOver sends the district; the fight asks the
  table). Until you switch, tools/bohemia_world_thirteen_pieces.py re-derives from your tables, and F17 goes red the moment the
  table and your tables disagree: change yours, run the tool, run tools/bohemia_world_thirteen_fight_kinds_sync.js.
- STAND-INS WANTED (24 map kinds dealt on a catch-all; the cut's stand-ins): the record's section 2 lists them.
- STILL OWED FROM 11/7: lay() makes six map houses in seven solid walls; the table says every house is a tile a man can be on
  (423(c)); BohemiaFightKinds.roofOK(name) answers it.

- ROW 586, FIXED: engine/bohemia_region_news.js PICKED_CLEAN_DAYS 14 (a town a crew took is left alone two weeks; a crew that
  finds it picked clean takes nothing). THE NEWS DOWN THE ROAD 28/0; the most-raided place APEX 17 a year (was LAKE BOHEMIA 27).
- TOOLS: tools/bohemia_world_thirteen_pieces.py (writes the pieces; --check), tools/bohemia_world_thirteen_piece_shots.js OUTDIR
  [kinds] (the fight on a phone for each kind, its dealt blocks in pieces.json).
- NEXT, IN THE COORDINATOR'S ORDER: (2) the 15 place boards as templates the generator places, held over 22 seeds (430); (3) the cut.

WORLD THIRTEEN (11/10, round three): BUILD 11/10j - THE CORNERS JOIN, BUILT, NOT YET SEEN (rule 442(d), the map's half; ask line 547;
COMBAT TWO shipped the boards' half as 11/10f). Record: records/BOHEMIA_WORLD_THIRTEEN_THE_CORNERS_JOIN_11_10_26.md. VOTE
world13-the-corners-join-11-10 (STAND-IN).
- THE GENERATOR: laneMouths (engine/bohemia_overmap.js, inside houseLanes): a mile street's own byte carries the mouths (16/32/64/128 a
  side street in from N/E/S/W). The page re-runs it after a home base's square takes its streets, then clears the squares again.
- THE PAINTER (__THE_CORNERS_JOIN__, slices/BOHEMIA_CITY_WORLD.html road case): the mouth's walk, gutter, lamp and pylon open 4.55 to
  7.45 q, a crosswalk across, the sidewalks turning the corner; the T's roadway runs through (houses and works); the works drives have
  a sidewalk and gutter now.
- GATES: NEW the_corners_join 7/0 (22 valleys node; 5 valleys x 6 tiles x 3 zooms in the page; planted shut / wide / kerb each red).
  Registered in the suite with my three older ones (kinds 17/0, a street in front 10/0, zones 9/0), all marked slow. the_map_streets_join
  J1 now reads a mouth as a join and waits for the towns (6/0). After the rebase: the board 193/0 alone, COMBAT TWO's the_streets_join
  13/0, every_building_on_the_road 9/0, home_base 86/0.
- NAMED FOR BOSSES (not hidden): the_first_boss_changes_the_map moves with where the boss lands, and the gate lands him somewhere new
  every run (freshStart takes Date.now ^ Math.random when no campaign code is set). G1 measured: main (ebfefc6e) 3 of 3 green; main
  f03752fd green G1 but red C1b once; this build with the corners switched off 2 of 2 green; this build 1 of 6 green (its C1b red too).
  No input of his ground reads anything this round changed (bossPlace, makeGround, cityRoute, cityWalkable and its three wraps,
  cityStepMins, freshStart: the map's kinds and the walk only; the street bytes reach only the painter's two inputs). Lopsided, not
  explained: BOSSES, pin the gate's campaign code (WORLD_SEED) so G1 and C1b measure the same place every run, then it says which.
- THE DEPLOY: shipped to main a66075f7 (VOTE sha 12986bd7). pages run 4398 (12986bd7) FAILED, all three deploy tries did not land
  (GitHub's side: 4396 before it SUCCESS); the workflow sent its fresh run 4402 (576b813d, carries a66075f7), on try 1 when this was
  written. Until a run carrying a66075f7 is SUCCESS the live site may still be 11/10i or older: the stamp says which.
- TOOLS: tools/bohemia_world_thirteen_corner_shots.js OUTDIR LABEL [X,Y,DX,DY] (the phone at a mouth, near and street stops).
- NOTES OWED: COOK FOUR: an apartment block at the street stop is a tall grey striped stack (the painter's slab, no close-up model),
  with the house models next door drawn over it; on main before this round too. The works models stay owed.
- NEXT, IN THE COORDINATOR'S ORDER: (3) the 15 place boards (fight_ground.json boards place_*) as templates the generator places, every
  asset kept (430), the template format first; then (4) the cut, with COMBAT TWO.

WORLD THIRTEEN (11/10): BUILD 11/10c - THE VALLEY HAS ITS ZONES (ship adb18098), BUILT, NOT YET SEEN. Record:
records/BOHEMIA_WORLD_THIRTEEN_THE_VALLEY_HAS_ITS_ZONES_11_10_26.md. VOTE world13-the-valley-has-its-zones-11-10 (STAND-IN). His vote 11/9 on
world13-a-street-at-every-house-11-7: YES.
- (1) ZONES, SHIPPED (429(g)): records/target/bb/land_use.json (twelve zones, shares, rules, streets); landUse() in engine/bohemia_overmap.js
  after the districts, before the real places: the works along the rail and I-15 and the two parks, no house inside the works, the
  estate seam, trailer parks on the cheap edge. 22 seeds: industry 2.8-3.4% (was 0.6-0.8), the cheap edge 0.7-1.0% (was 0.2-0.3).
  Gate gates/the_valley_has_its_zones_gate.js 9/0.
- (2) THE TABLE, EXTENDED: every map kind its zone (F14). COMBAT TWO's fight already loads engine/bohemia_fight_kinds.js.
- 429(h) THE MAP'S HALF: every works block a truck drive (houseLanes, LANE_WORKS), a container yard at a dead end, cross streets every
  third block through back-to-back house rows. The rest of the map's buildings (resorts, downtown packed together) next.
- TOOLS: tools/bohemia_world_thirteen_inline_generator.py puts the WHOLE generator into the map page (run it after every engine edit;
  Z5 holds it); tools/bohemia_world_thirteen_land_use_sync.js; tools/bohemia_world_thirteen_zone_map.js (a valley's zones as a picture).
- NOTES OWED: COMBAT TWO: its lay() still makes six map houses in seven solid walls (one marked line can read BohemiaFightKinds.roofOK,
  423(c)); its board gate is 193/0 alone and moved to 190/2 once under load (S1 at an industrial spot, K1 blockers at seed 7's Strip):
  it re-rolls valleys inside the page while the frame loop runs, a likely cause not proven. COOK FOUR: the works blocks up close are
  the painting's boxes (no models, unlike the houses); with the works now a corridor, a warehouse and a shed model are owed.
- NEXT, IN THE COORDINATOR'S ORDER: (3) the 15 place boards (fight_ground.json boards place_*) as templates the generator places
  where that kind of place lands, every asset kept (430), the template format first; then (4) the cut.

WORLD THIRTEEN (11/7, after the ship): THE COORDINATOR'S ROUTINES (rules 430, 429(f)(g)(h)) READ; the round's order is now (1) zones,
(2) the table (SHIPPED), (3) templates, (4) the cut, with 429(h) (every building on one road network) under (1) and (3), and 430 (every
asset of the 15 boards kept and used; only layout, placement and rules change).
- MEASURED FOR 429(g), 22 seeds (tools/bohemia_world_thirteen_zones_measure.js, every district read into twelve zones): the zones all
  exist but the balance is not the real valley's: houses 29.2-30.7% of the map, mile streets 25.5-27.9%, open land 18.8-20.9%,
  transport 12.1-13.2%, commercial 3.6-4.3%, the Strip 2.3-2.4%, green 1.3-1.9%, water 0.8-1.0%, INDUSTRY 0.6-0.8%, civic 0.4-0.6%,
  downtown 0.3-0.4%, the cheap edge (trailer parks, swap meets) 0.2-0.3%. Industry is scattered single blocks: 2,328 house blocks touch
  one, 6 sit inside one. NEXT: the land-use file (zones, share ranges from the real valley's zoning, adjacency rules, a street pattern
  per zone), an industrial corridor by the rail and I-15, the cheap edges by the freeways and the industry, then the gate over 22 seeds
  with planted fails; then every non-house building on the network (97 in 100 built blocks already touch a street; the misses are
  resorts and downtown blocks packed together).

WORLD THIRTEEN (11/7, chat 02m, the map's generation and ONE MAP; VAMILY rule 429, asks 492, 504, 505, 507, 508, 509). BUILD 11/7o (ship f5880ae8) -
EVERY HOUSE ON A STREET. BUILT, NOT YET SEEN. Record: records/BOHEMIA_WORLD_THIRTEEN_ONE_TABLE_AND_A_STREET_AT_EVERY_HOUSE_11_7_26.md.
VOTE world13-a-street-at-every-house-11-7 (stage stand_in).
- (1) ONE TABLE, SHIPPED: records/target/bb/map_fight_kinds.json (a modder's file): 88 map kinds, the town's 12 lots, 23 landmarks
  and its wall and two towers, your lot's 10 pieces, the map's 6 house models: storeys (a 1/2/3 mix), in or on the roof (no
  ladder), cover, what blocks, a street in front. engine/bohemia_fight_kinds.js (BohemiaFightKinds) carries it word for word
  (tools/bohemia_world_thirteen_fight_kinds_sync.js writes it). The painter stands each house as tall as the table says on its
  own roll; vbHouseStorey(gx, gy, lot) answers the fight the same storey. Gate gates/the_map_kinds_have_fight_answers_gate.js.
- (2) THE STREETS, SHIPPED: engine/bohemia_overmap.js houseLanes(m) (__A_STREET_IN_FRONT_OF_EVERY_HOUSE__): every house block its
  own street down its middle, joined to a mile street straight on or as a T, a pocket's track out, the trailer park the one
  exception; the painter lays it (the houses case: a sidewalk each side, a row of houses each side facing it, a bulb where it ends);
  the models face it (bohemia_map_houses.js pick, lot 32+). The fight gets it by being cut from the map. Gate
  gates/a_street_in_front_of_every_house_gate.js (22 seeds). Before: 27% of house tiles on suburb boards had a street beside them;
  now 100%.
- NEXT, IN ORDER: 429(h) the map's half (every building, not only houses, on one joined road network, roads 1 to 4 tiles); 429(c)+(f)
  the 15 place boards (fight_ground.json boards place_*) as templates the generator places where that kind of place lands; 429(g)
  the land-use layer; then 429(a) the cut with COMBAT TWO.
- NOTES OWED (in the record, section 5): COMBAT TWO (lay()'s one-in-seven roof can read vbHouseStorey; its board gate's truth now
  reads the house streets, one marked block); RUN (the_map_stands_taller H1 holds the old storey roll, one marked block); COOK FOUR
  (a two- and three-storey house model are owed: the table is 45 in 100 two storeys).
