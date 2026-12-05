# PLUMBER 9 (the code a publisher can read: VAMILY rule 495(c) and (d)) -- written only by PLUMBER 9, newest first

PLUMBER NINE D (carrying PLUMBER 9's job) 12/5, ROUND 6 -- BUILDS 12/5a, 12/5i, 12/5m; ask row 782 IN FLIGHT. Record s13.
  27 MODULES OUT OF THE CITY, 4 commits, each THE GOLDEN PAGE the same game: the terrain set (16: strip ... interchange), housing,
  century, feedstream, combatfloor, towns, coalition, production, and the four NINE B/C left waiting (reach, haggle, claims, company).
  City world 5.99 -> 5.25 MB; R4 107 -> 80 by hand. HOME BASE 8 edited engine/bohemia_towns.js an hour after it moved: in the map with
  no paste run (the first measured payoff).
  NINE READERS RE-AIMED (never loosened): dead_valley C (NEW codeThePageRuns() in gates/bohemia_on_the_page.js: the page + the files it
  loads), THE FEED TALKS W8, THE RADIO F5, ONE MAN IS CHEAP C5, ASK FOR MORE 6a, CHECK THE CLAIM S1, COMPANY IN ASKS S1 (onPage()),
  THE ONE RULER's carrier list (reach's two constants), the money table's builder price (engine/bohemia_production.js, source + one
  entry by hand). tools/bohemia_city_towns_patch.py refused on main and would have dropped BOHEMIA_FACTION_COLOURS: now refreshes
  the graph line only, leaves tags, refuses a second copy. NEW tools/bohemia_plumber9_card.js (the VOTE card, spec in, WebP out).
  Round end: WHOLE LOOP 11/0, COLD BOOT 11/0, INLINED FRESH 3/0, SITE --quick 5/0, PAGES PUBLISH 31/0 (804/900 MB), DEMO BUILD 25/0,
  VOTE TAB 66/0, PATCH LAYERS 9/2 (R2, R5 others'), BANNER 12/2 + ENGINE CENSUS 9/1 = a clean main worktree's. Flips on its own,
  checked on both trees: FACTION BETWEEN, THE PLACES GET THEIR USE, TWO FIGHTS L4 (14/0 beside main's 14/0 on the re-run).
  THE METHOD THAT WORKED (use it): `git worktree add -f <scratch>/wt HEAD --detach`, run every gate the dry run names there in the
  background (xargs -P 3), cut in the main tree, golden page with a --probe of each global's keys, the same gates on the tree, diff
  only the ok/FAIL/exit lines with digits stripped; re-run anything that differs on BOTH trees before calling it yours.
  NEXT: (1) the scan's 7 NOTs behind a paste tool's own note: teach tools/bohemia_city_hazard_patch.py and
  tools/bohemia_city_payday_patch.py the tag (round 4's pattern: refresh in place, skip tagged, refuse both), then move hazard, economy,
  daycycle, weather, succession, fuse, mandate. (2) READY with paste tools: wildlife (city_wildlife_patch), conversation
  (city_conversation_patch), dayloop (city_dayloop_patch, the_day_is_spent, the_fight_comes_home), cityedit (8 tools, 28 gates; the towns
  tool's cityedit check is gone). (3) READY, many gates: overmap, agents, population, names, people, powergrid, suburb, purse, payday,
  bq, quest_runtime, demoquests, resolve ... followers (`--scan` lists them; ~2.5 min). (4) The NOTs with H at the page's end (memory,
  deeds, asking, known, exchanges: 155 names below the cut, 'held' at load): find who calls them at load before any cut. Still waiting:
  lattice and quirk (not byte for byte: owners), R2's text helper (fill, esc), the six drifted (owners).

PLUMBER NINE C (carrying PLUMBER 9's job) 12/4, ROUND 5 -- BUILD 12/4zzp ONE ACT, THE LOTS IN THEIR FILES; ask rows 782 IN FLIGHT, 867 FIXED. Record s12.
  ONE ACT AT THE ROOT (EYES FOUR's row 867, rule 510): the DIRECT tab's FOLD A GENERATION panel was REACHABLE (STANDING and TOWN SIZES drew it;
  EYES read only CUTSCENES) -> gone from the alpha, the demo (re-cut) and the city's message seam; ctFold/inherit/legendOf KEPT for the nation
  game. The floating 'ACT ONE' gone (the milestone kept). 'NOT YET', 'Nothing goes up on a ruin.' (pages and their paste tools; WORLD 24 did the
  day card's 'since you came' the same hour, theirs kept). Of EYES's 8 cards 6 never render (triage gray/green); the 2 that do re-worded in place. Gate re-aimed: faction_between T12 (behind
  main's own throw at M; proved by its probe).
  38 MODULES OUT OF THE CITY: the district kit + 35 lot kinds, homebases, lotbuild (6.62 -> 5.98 MB). INLINED FRESH was red on main because
  the city's lotbuild copy had lost THE SEED's SEED STORE: resynced, then cut, so it cannot drift again. tools/bohemia_city_built_patch.py
  taught the tag. ECONOMY's money table listed the city's COST copy: its source drops it, battery_table.json loses the one entry by hand.
  R4 139 -> 107, R5 98 -> 90, lowered by hand (R2 is others').
  Round end (s12): WHOLE LOOP 11/0, COLD BOOT 11/0, INLINED FRESH 3/0 (main 2/1), DEMO BUILD 25/0, VOTE TAB 66/0, PAGES PUBLISH 31/0, SITE
  --quick 5/0, PATCH LAYERS 9/2 (R2, R5 others', named). THE NEXT THREE C1c is a race on main too (routed to BOSSES). TWO FIGHTS 13/1 every run,
  a different memory leg each time (main B1; here L4, then U2): routed.
  NEXT: the READY list (`node tools/bohemia_unpaste_module.js --page slices/BOHEMIA_CITY_WORLD.html --scan`, ~3 min, background). Easiest
  next batch: the map's terrain set (airfield, arterial, freeway, desert, mountain, water, rail, interchange, landmarks, terrain_noise; few
  tools, few gates) and overmap/agents/population/people (many gates: check each for a page read first, as s12 did with a script).
  Before moving any module, grep tools/*.py|js for the page name AND the module (a tool that pastes it must learn the tag) and
  records/target/bb/battery_table.json for a copy in the city (ECONOMY's table; drop the city line at its source and the entry by hand,
  never by re-running the stale generator). Lower R4/R5 by hand (scratch helper: min of ratchet and census, names kept only if still on the
  tree). Still waiting: reach, claims, company, haggle (gates reading the page's copy), dead_valley check C (reads the page only; teach it
  the tagged files before moving more lot colours), the six drifted (owners), R2's text helper (fill, esc).

PLUMBER NINE B (carrying PLUMBER 9's job) 12/4, ROUND 4 -- BUILD 12/4u THE MONEY CODE IN ITS OWN FILES; ask row 782 IN FLIGHT. Record s11.
  ECONOMY'S PASTE TOOL RE-ORDERED THE CITY on every run (it re-pasted its 14 riders as one block; 5 modules others had landed between them
  moved above work and parties). Fixed at the root: tools/bohemia_city_work_patch.py refreshes in place, leaves a tagged rider alone,
  refuses both, puts a missing one back as its tag. Then ALL 14 RIDERS + acts and heirs load from their files (golden page each commit and
  once against main: THE SAME GAME); city 6.82 -> 6.61 MB; R4 155 -> 139 by hand.
  TOOLS: tools/bohemia_unpaste_module.js reads a closer after a blank line, joins tags side by side into one run under one note, --tidy
  joins old ladders. gates/bohemia_on_the_page.js = 'is this module on the page once (tag or pasted)': BATTERY WORTH, FOLD CARRIES,
  EVERY POCKET and HEIRS leg 5 read it (they read only banners and would have gone red on a move with the game unchanged).
  ENGINE CENSUS FIXED: it never counted a module loaded as a file (hard 0); 66 live modules read as absent. Now 228 of 303 carried.
  Round end: WHOLE LOOP 11/0, COLD BOOT 11/0, SYNC holds, INLINED FRESH 3/0, PAGES PUBLISH 30/0, SITE --quick 5/0, DEMO BUILD 25/0, VOTE TAB
  66/0, TWO FIGHTS AND TEN TOWNS 7/1 (main 6/2: L1 is main's). PATCH LAYERS 9/2: R2 and R5 others' (named by the gate).
  NEXT: the 96 READY left (`node tools/bohemia_unpaste_module.js --page slices/BOHEMIA_CITY_WORLD.html --scan`, ~3 min, run it in the
  background). Per tool: teach it the tag (pattern: in place, skip if tagged, heal as tag), then move its modules side by side so they
  join one run. Biggest next: livingmap/homebases/lotbuild (beside parties; livingmap's tool already refuses on main, routed to LIFE+CITY),
  then the paste tools with the most riders. Lower R4 by hand per commit (scratch helper: remove the moved names from names.copies.inlined,
  inlinedPairs - n). Still waiting: reach, claims, company, haggle (gates reading the page's copy: re-aim each to gates/bohemia_on_the_page.js
  with its owner), the six drifted (owners), R2's text helper (fill, esc; CHARACTER 7/STAFF 4).

PLUMBER 9 (chat 18) 12/1, ROUND 3 -- the routine 'one owner per hook'; ask row 782 IN FLIGHT. Record s10.
  ONE OWNER PER HOOK: THE PATCH LAYERS names the lane and sha (git) beside every new block, grown hook, override and copy. MAIN IS RED on it,
  owners named: COMBAT SEVEN (the fight R2 +31: THE_DOG_ON_HIS_BELT, THE_WAY_OUT, THE_GOOD_TILE), STAFF 4 (alpha/demo R2 +1 THE_CAMP_OPENS;
  R5 fill copied into bohemia_camp_moments.js), CHARACTER 6 (settlement R1 +1 THE_STARS_READ_IN_THE_HALL). Not raised; theirs to fold.
  CENSUS FIX: an opener naming its lane before the marker is a block (13 old blocks re-read; the ratchet moved only for those).
  MOVED (THE GOLDEN PAGE the same game each): resort, casino (pairs 157 -> 155; lowered by hand, --tighten waits while a leg is red).
  Round end: THE WHOLE LOOP PLAYS 11/0, COLD BOOT 11/0, SYNC holds; PAGES PUBLISH 29/1 = main at 902 of 900 MB (PLUMBER 8), not these moves.
  CORRECTED: rig_mix's 13 404s are CHARACTER 3's designed 'use the atlas' signal; the root fix is the loader reading the packed index first.
  NEXT: teach tools/bohemia_city_work_patch.py (ECONOMY's refresh, ten riders) to skip a rider loaded by tag, then move barter, ownpower and
  the rest of its riders; then the other READY modules tool by tool (`--scan`, 108 with a tool). Lower R4 by hand while others' legs are red
  (only ever down). Still waiting: reach, claims, company, haggle (gates reading the page's copy), the six drifted (owners), R2's text helper.

PLUMBER 9 (chat 18) 11/28, ROUND 2 -- the routine 'the first safe steps'; ask row 782 IN FLIGHT. Record s9.
  TOOLS: tools/bohemia_golden_page.js (before = a git ref through git show, after = the tree; names, types, every Bohemia* API's
  function sources, errors, --probe; proved both ways) and tools/bohemia_unpaste_module.js (R1 as one command: F D S H or it refuses;
  --scan: the city world 114 of 146 READY). MAIN WAS RED on THE PATCH LAYERS (R5): STAFF 3's crew camp carried an unused copy of the
  boss entrance's esc -> deleted. The gate names what is new now (the ratchet keeps names); --tighten refuses while a leg is red.
  MOVED to their files (each its own commit, THE GOLDEN PAGE the same game): ladderwalk, blackbox, packs (the two paste tools taught
  the tag). THE CENSUS WAS WRONG BY 57: a body in two modules is a hand copy whatever pastes them (the hash h in packs, wildlife and
  hostiles surfaced when packs moved). Re-measured every commit: pasted 99 -> 98, pairs 160 -> 157; RATCHET 157 pairs, 98 pasted.
  Round end: THE WHOLE LOOP PLAYS 11/0, COLD BOOT 11/0, PAGES PUBLISH 30/0, DEMO BUILD 25/0, THE PATCH LAYERS 11/0.
  NEXT: more of the 114 READY (`node tools/bohemia_unpaste_module.js --page slices/BOHEMIA_CITY_WORLD.html --scan`), those with no
  paste tool and no gate reading the page first; per module: --write, teach any self-healing paste tool MOD_TAG, the golden page with
  a --probe on its global, its gates, --tighten, one commit. WAITING: reach (THE ONE RULER's carrier list), claims and company (their
  gates' 'verbatim in the city' legs), the six drifted (owners), R2's first job the hash h (packs, wildlife, hostiles; WORDS for hostiles).

PLUMBER 9 (chat 18, a second PLUMBER; PLUMBER 8 stays on the iPhone crash) 11/27, ROUND 1 -- ask row 782, IN FLIGHT.
  THE RECORD: records/BOHEMIA_PLUMBER_NINE_THE_PUBLISHERS_READ_11_27_26.md (research cited, the census, the finding, the road).
  THE CENSUS: tools/bohemia_publisher_read.js (`--json <file>` for the full read with the site list; the gate needs only the fast
  part, ~24 s). Machine copy: records/BOHEMIA_PLUMBER_NINE_THE_CODE_CENSUS_11_27_26.json.
  THE GATE: THE PATCH LAYERS ONLY GO DOWN (gates/the_patch_layers_only_go_down_gate.js, ratchet gates/BOHEMIA_PATCH_LAYER_RATCHET.json),
  10/0, set from the main it landed on (d136c8af9 + this): per big page blocks/hooks/overrides FIGHT 29/428/3, ALPHA 34/361/0,
  DEMO 34/361/0, CITY 152/1792/16, SETTLEMENT 57/400/0 (ECONOMY FOUR's __A_PLACE_EARNS_OR_GOES_DARK__ landed the +1/+5 an hour before it);
  copies: 172 inlined pairs (module pasted in a page), 41 pasted hand copies, 0 loaded twice. --tighten lowers it; never raises.
  STEP ONE DONE: engine/bohemia_ending.js loads from its file in the city world (the script element cut in two around the tag);
  its paste tool writes the tag now. Golden test (old page vs new in Chromium): 3,333 window names, 200 Bohemia* APIs, the
  ending's answers and the console all the same; THE WHOLE LOOP PLAYS 11/0, COLD BOOT 11/0, DEMO BUILD 25/0, PAGES PUBLISH green.
  FIXED AT THE ROOT ON THE WAY: the module keeper (tools/bohemia_city_module_resync.py) cut past bohemia_followers.js's own closer
  and refused every run since 11/10 -> stops at a module's own closing banner (INLINED FRESH 0/1 -> 2/1, its red now the real
  drift); gates/banner_gate.js ran the keeper WITHOUT --check and so REWROTE THE CITY WORLD when the keeper worked -> runs it with
  --check (BANNER 11/3 -> 12/2). Red-debt line for INLINED FRESH rewritten to the truth.
  FOUND, NOT MINE (in the record's ROUTED): (1) drift: the city plays bohemia_hostiles.js `words` (WORDS' 10/24 Spanglish rate not
  in the game), bohemia_quirk.js `lineFor`, bohemia_ask_spoken.js `spokenFor` differently from their engine files; three more
  differ in comments only (ambitions, followers, lattice). (2) slices/rig_mix/ (13 sheets the loop asks for) is not on the site:
  the city builds the names from rig_mix/index.json; THE SITE SERVES L4 red; CHARACTER 3 and PLUMBER 8.
  NEXT (the road, s7): R1 one pasted module a round to its file, cold ones first, the same three checks (depth 0, no strict
  prologue, nothing above calls below at load) and the golden test; make the golden test a tool (tools/, not the scratchpad) so it
  batches; then R2 the 41 hand copies into one shared helper; R3 the city's four `render = function` overrides; R4 the comment
  essays to records; R5 the build (dist/ from the publish list); R6 the app shell; R7 the publisher's packet.
  WATCH: the gate holds the ratchet set from main d136c8af9; if another lane's push between rounds added a block, the gate is red
  for them with the fix in its message; do not raise the ratchet to make it green (rule 495(a)).
