# ASSETS ONE: EVERY OLD ASSET AND EVERY STAND-IN, RANKED (12/13/26)

VAMILY rule 634(d), his standing screen law 15. Ask row 1114. Owner ASSETS ONE (handoffs/ASSETS.md).

PAOLO 12/13, with a screenshot of a roaming band on the map (records/paolo_screens/BOHEMIA_PAOLO_OLD_ASS_ASSETS_LOAD_FIRST_12_13_26.jpg:
four blocky early 3-D test mannequins under a banner, three red skulls over them, pulling a little wagon):
"What's up with these old ass ugly assets, bruh? Like, you have to, I need you to, like, go on a hunt for these old ass assets
throughout the game too, bro. Like, you still just have, like when we first started off with the 3D shit, like, I see these guys,
like, load in before some of the other shit too. Like, what's up with these old ass assets?"

## 1. THE ONE HE SAW FIRST (found, measured)

What draws a roaming band: `slices/bohemia_wild_bands.js` drawBand. Its men came from `mapPeopleOf('job', i)` in
`slices/BOHEMIA_CITY_WORLD.html`, which read `RIG_POOLS.job = ['thug', 'marksman', 'poacher']` off `slices/BOHEMIA_RIG_PEOPLE.png`.
Those three are COOK THREE's first 3-D tests, baked onto the map's sheet on 10/19 (BOHEMIA_RIG_PEOPLE.json: "RUN [the 3D models in the
demo] 10/19"): the THUG is the pink box head, the MARKSMAN the bucket helmet, the POACHER the pith helmet. They are exactly the four men
in his picture. It was not a stand-in that never swapped: it was the old art, still wired, for every band of men of every faction.

Why he saw them "load in before some of the other shit": the map waits for BOHEMIA_RIG_PEOPLE and BOHEMIA_RIG_CAST (both 10/18-10/19)
before it draws anybody, and only THEN asks for the newer sheets (RUN TWO's rolled people, slices/rig_mix, 10/23) the first time a gang is
drawn. So the oldest people on the map were always the first people on the map; and every gang's party, gate crowd, post, collector and
meet card showed its gang's one 10/18 look first and then turned into somebody else when its own men landed.

Before (the demo, phone upright, the busiest open block, his own sight, served the files as main had them): 
records/target/assets_one/before/before_phone_portrait_z1_whole.jpg and the crops beside it. After (BUILD 12/13b, the same walk):
records/target/assets_one/after/after_phone_portrait_z1_whole.jpg. Side by side: records/target/assets_one/BANDS_BEFORE_AFTER.jpg.
Taken with tools/bohemia_assets_one_shoot_the_bands.js (BOHEMIA_SERVE_OVERLAY=<a folder of main's copies> for the before).

## 2. THE LIST, RANKED BY HOW OFTEN A PLAYER SEES IT

Tab names as he knows them: the MAP is the game's map (the demo and the RUN tab of the alpha), THE FIGHT is the fight that opens off it.

| # | What | Where (tab) | How often | What replaces it | Status |
|---|------|-------------|-----------|------------------|--------|
| 1 | The wild bands' men: the box-head thug, bucket-helmet marksman, pith-helmet poacher (BOHEMIA_RIG_PEOPLE thug/marksman/poacher, 10/19) | MAP, every band of men of every faction (road crew, water crew, kids, heavies, keepers, flock) and the Mechanic's man | All the time: rule 604 puts several bands in his sight at once | The men the fight itself dresses that faction in: records/target/bb/map_looks.json, written from the fight's own data (kids are the kids, the water crew the water crew; brigands RUN TWO's rolled people), drawn whole or not at all | FIXED, build 1 |
| 2 | The first fight's first man: the fight's brigand thug pool listed tier_thug (the same box head, the fight's copy) FIRST; the brigand poacher pool listed tier_poacher first | THE FIGHT, the road's first faction is the brigands (ours.road_factions.from), so the very first fight and most early road fights | Every early road fight | The rest of the same pool (person_homeless_*, person_colorful_*; person_volunteers_*, person_caravans_*) | FIXED, build 1 (records/target/bb/ours.json people_looks.band) |
| 3 | The crews on a job (three men under the red flag), the crew hunting him, a party with no gang, the job kinds' people (cargo, escort, camp), a post with no gang, a collector with no gang: all thug/marksman/poacher | MAP | Every held job, every hunt | The fight's own default pool (map_looks.json job: RUN TWO's rolled people), all in or nobody | FIXED, build 1 |
| 4 | Every gang's party, gate crowd, post, collector and meet card: BOHEMIA_RIG_CAST's one look of the gang (10/18) stood in until the gang's own rolled men landed, then the man turned into somebody else | MAP, the meet card | The first time each gang is seen, every boot | Nothing until the gang's own rolled men are in, then the men themselves, once (mapPoolIn) | FIXED, build 1 |
| 5 | The town crowd: the barber's first 3-D men (layered_fall, coil_crown, temple_taper, 10/19) stood in until the town's five sheets landed; with no people in at all, COOK's flat CROWD mask | MAP, the crowds in the city and at a town's gate | Every boot | Nobody until all five town sheets are in | FIXED, build 1 |
| 6 | HIM: COOK's flat YOU mark whenever his own sheet was not in yet; on the alpha his old baked 2-D body (the street's) until his 3-D sheet landed; the 10/19 'body' if his sheet failed | MAP | Every boot on the alpha; on the demo only if his sheet is slow | Nobody until his own sheet is in, then him, once | FIXED, build 1 |
| 7 | His two men: the barber's 10/19 man if his own man's sheet failed | MAP | When a sheet fails | His own man or nobody | FIXED, build 1 |
| 8 | A party on the alpha: COOK's flat party mask when its people were not in or failed | MAP (alpha) | Every boot on the alpha | Nobody until its men are in | FIXED, build 1 |
| 9 | A town's building: COOK's flat mark when the tier's picture was not loaded | MAP | Before the painting and the pictures land | Nothing drawn; the name plate keeps its place | FIXED, build 1 |
| 10 | The spoils screen's sample of the dead (when it cannot read the fight's own scene): every enemy body drawn as tier_thug or tier_poacher | THE FIGHT's spoils | When the fight's scene is not readable | A body's own look when it carries one, else the current pool's men | FIXED, build 1 |
| 11 | The alpha's map before the painting lands: the old per-block pictures, the towns' old pictures (map_towns/BOHEMIA_TOWN_IN_GROUND_*, the old hero pictures), the 28.5 MB late tile bank (BOHEMIA_CITY_TILES_LATE); the demo already waits for the final look (rule 174, 10/25), the alpha's RUN tab never did ('the workshop has no such line to wait on') | MAP on the alpha | Every alpha boot | The alpha's city waits like the demo's (FINAL_ONLY inside any shell's city frame, never on the bench walk) | FIXED, build 2 |
| 12 | The two dead sheets still downloaded at every boot: slices/BOHEMIA_RIG_PEOPLE.png (484 KB) and slices/BOHEMIA_RIG_CAST.png (937 KB), and the map waits for them before it draws anybody, though nothing draws from them after build 1 | MAP (the load) | Every boot | Not fetched; the wait drops them | FIXED, build 2: of the five gates that read them, two are re-aimed (the_map_never_waits_on_the_glass reads a man the map really draws; your_main_guy_leads_the_walk asks the old 'body' itself for its comparison), three need nothing (the_maps_people_are_packed skips a sheet that never came, the_far_end_is_painted and everybody_idles read files or the crowd) |
| 13 | The alpha still bakes and posts the old 2-D cast, crowd and his old body to the city (citySendPlayer, the cast bake), which after build 1 the map never draws | the alpha (no picture: work and memory only) | Every alpha boot | OLD_2D_GONE on the alpha too | ROUTED to PLUMBER: never drawn now (build 1 and 2), only boot work and memory on the workshop; whether a dev tab still reads the bake is the workshop's question |
| 14 | rigSetOf(), the 13 gangs' one look: no live call left after build 1 | code | never seen | gone | FIXED, build 2 |
| 15 | The __RIG_CAST_OFF switch (the old 2-D cast everywhere, "for the before-and-after picture only") | code, a checker's switch | never by a player | kept as a switch; the gate allows it only behind the switch | KEPT (named) |

## 3. NEEDS ART (no current asset exists; nothing invented)

- THE FIGHT'S CEILINGS of the insides without a picture: truss, dome, span, tray, joist (and coffer, deck, vault until their pictures load)
  are drawn in code; the fight's own comment calls the drawn kind 'a stand-in' (slices/BOHEMIA_FIGHT.html ceilingSheet, rule 451(a)).
  The casino, garage and tunnel ceilings have COOK FIVE's pictures ('have' true); the convention hall, stadium, terminal, data hall and
  warehouse kinds have none. What each should be: one bay of that ceiling seen from below at the fight's camera, repeating edge to edge,
  at the fight's 10% (the garage's own spec in slices/fight_ground/garage/garage.json). Routed to COOK FIVE / COMBAT THREE: the fight's
  system, not this lane's.

## 4. ROUTED (an old asset or stand-in inside another lane's screen or system)

- TOWN THREE (was TOWN TWO, split 12/13): the signs on sticks in every place screen (the hire silhouette, the drink, SCAVENGE), rule
  634(a), already that lane's job; seen again on the walk, records/target/assets_one/walk_up/03_the_first_town_at_rest.jpg.

- SOUNDS: the music shell plays an older sound until a newer recording loads, on purpose ('never silent'): the old shot until the real
  one is in, the old fall, the 8/11 voice until the voice bank is in, TRAVELBED until the journey's recording is in, his song live until
  its recording is in (slices/BOHEMIA_ALPHA_0_9.html, the comments at 'until it is in'). Law 15 is written for pictures ('nothing shows an
  old stand-in'); whether a sound may stand in is a sound call. Routed to the SOUNDS lanes with the list.
- THE FIGHT, the ceiling's loading race: if a pictured ceiling (casino, garage, tunnel) is not in UI.imgs when the board's ceiling sheet
  is made, the drawn kind stands in for the whole fight. Routed to COMBAT THREE with the line (ceilingSheet).

## 5. THE GATE

gates/no_old_asset_gate.js (in the suite as NO OLD ASSET): the files leg reads every live page and script for a draw from the dead looks
and sheets (records/target/BOHEMIA_DEAD_ASSETS.json) and for a fall-back to a stand-in while loading; the page leg plays the demo on a
phone and records every person the map draws for a stretch of real play, and fails on one drawn from a dead sheet.

## 6. BUILDS

- Build 1 (BUILD 12/13b): items 1 to 10. With it: a party or band whose men are still on their way is not a tap mark either (the map
  took taps on a party nobody could see); the men of every band within three times his sight are asked before it walks into his sight,
  so it appears as itself the moment it does. Checkers re-aimed to the newer rule, each because it was reading the stand-in:
  THE FACE ON THE MAP IS HIS B1 to B3 (on the alpha it measured his old baked 2-D body standing in for him while a NEW GAME holds his
  3-D sheet behind the first town; it now measures him once his own sheet is drawn), THE WILD IS FULL OF BANDS W2 (it read one frame
  the instant he landed, when the 10/19 men were always already loaded; it now reads the frame once the band's own men have landed),
  EVERY GANG AT ITS POSTS (the post's drawer is mapPoolIn now). Measured on the demo by NO OLD ASSET P1: every person drawn over twenty
  frames came off rig_mix (the rolled people) or the fight's own sheets (the water crew, the kids, the heavies, the keepers), none off
  the two dead sheets, no COOK mark.
- Build 2 (BUILD 12/13f): items 11, 12 and 14. The alpha's city frame is FINAL_ONLY like the demo's (inside any shell's city frame,
  never on the bench walk; a page that opens the map file on its own keeps the old bench for the checkers that read it): no old
  per-block pictures, no towns' old pictures, no late tile bank, no old body on the alpha while the real art loads. BOHEMIA_RIG_PEOPLE
  and BOHEMIA_RIG_CAST are no longer fetched or waited on (the map waits on his own sheet, the rolled people's index and his men's
  sheets); rigSetOf is gone. NO OLD ASSET F4 (the files) and P3 (no request for either sheet from the title on) hold it.
- Pre-existing reds met on the way, named for their owners, not this lane's: EVERY GANG AT ITS POSTS G11 (a tap at a town's door
  answers a party standing there; red the same way on main's own files, run with BOHEMIA_SERVE_OVERLAY), THE FACE ON THE MAP IS HIS
  A2 and A3 (on the quarantine list since 11/10; A3's 4,200-character window was already 5,743 on main); ONLY THE FINAL LOOK F2 (12 s
  after GO on a NEW GAME, under the first town, the map's last frame holds no 3-D person, so mapFinalLook reads 'a person on the glass';
  the same on main's files from before this lane, on build 1's and on build 2's; F3, no old layer drawn after GO, green on all three);
  THE MAP ANSWERS AFTER BEGIN M5 (the morning offer never rings; the same on main's files from before this lane). F4 of ONLY THE FINAL
  LOOK passed and failed on the same tree as the box's load changed (the first frame against 0.6 s later); it is a timing leg.
