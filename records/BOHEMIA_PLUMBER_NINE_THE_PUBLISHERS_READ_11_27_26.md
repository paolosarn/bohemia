# THE PUBLISHER'S READ (PLUMBER 9, 11/27/26, VAMILY rule 495(c) and (d); ask row 782)

PAOLO 11/27: "don't just fuck it up and fix it with fucked up coding duct tape... everything has to have the final
organizational work of the code in mind... when we give it to a publisher... the sloppier it's organized and the things
don't link together... the more difficult at the end... as we're getting it published live."
THE BRIEF (records/BOHEMIA_THE_FINISH_LINE_AND_THE_ROAD_11_2_26.md s2, s3): a phone app first, through a publisher, a web
version hosted by one; the final game about a year out; "every piece built for the demo is built to last into the final game."

This round: (1) research, cited; (2) the code measured as it is; (3) a gate that counts the patch layers and the copies, a
ratchet that only goes down; (4) the road, and the first small safe step taken. Machine census:
records/BOHEMIA_PLUMBER_NINE_THE_CODE_CENSUS_11_27_26.json (the landing tree, after step one; re-made by `node tools/bohemia_publisher_read.js --json <file>`).

## 1. THE RESEARCH (both angles: how studios do it, and the real rules of the stores and portals)

WHAT A PUBLISHER'S ENGINEERS LOOK AT. There is no one published standard; the sources are consultants and platform docs,
so this is directional, and it agrees with itself:
- A game-tech review before money moves looks at "the build, licenses, production pipeline and readiness for target
  platforms", and in a deeper pass "engine versions and patches, middleware and licenses, open-source components, build
  reproducibility, CI practices and performance captures", on "the studio repository and build machine"
  ([Cornford and Cross, From Development Build To Deal](https://cornfordandcross.com/market-insights/from-development-build-to-deal-assessing-game-technology/);
  [1023jack, Tech Due Diligence For Game Publishing Deals](https://1023jack.com/market/tech-due-diligence-for-game-publishing-deals/)).
- General code diligence reads "source repositories, commit history, coding standards, test suites, dependencies,
  security controls, CI/CD practices, technical documentation, and evidence of technical debt"
  ([KMS Technology, red flags in code review](https://kms-technology.com/blog/software-code-review-in-due-diligence-key-red-flags-investors-should-watch-for/);
  [Umbrex, the walk-the-repo playbook](https://umbrex.com/resources/software-product-and-technology-due-diligence-playbook/codebase-and-engineering-health-the-walk-the-repo-playbook/)).
  "If there's no automated testing, you are trusting human memory"; "watch the team run their tools" rather than read
  summaries ([dredyson, M&A technical due diligence](https://dredyson.com/the-hidden-truth-about-how-long-making-a-game-takes-in-reality-compared-to-expectation-in-ma-technical-due-diligence-a-complete-step-by-step-guide-for-evaluating-development-timelines-code-quality/)).
- What a publisher pays against is a milestone "written so that a third person can read [it] and determine exactly what
  [it] should accomplish" ([Game Developer, Milestones and glass houses](https://www.gamedeveloper.com/production/milestones-and-glass-houses-preventing-your-development-schedule-from-shattering-part-1)).
  Platforms hold a game to a technical requirements checklist before release (the TRC idea:
  [Newcastle University TRC workshop](https://research.ncl.ac.uk/game/mastersdegree/workshops/technicalrequirementschecklists/Technical%20Requirements%20Checklist%20Workshop.pdf);
  [Defold porting guidelines](https://defold.com/manuals/porting-guidelines)).
  WHAT THAT MEANS FOR US: our 1,255 gates ARE the evidence a reviewer asks for, but only if the reviewer can run them and
  read what they guard. Today they guard pages that carry their own history (s3), so the test plan reads like a diary.

THE PHONE APP. The usual road for a web game is a native shell around a web view:
- Capacitor's own guide says its WebGL and canvas support makes games feasible on modern phones
  ([Capacitor, Game Development](https://www.capacitorjs.com/docs/guides/games)); the Phaser community uses it to reach the
  stores ([abratabia, native wrappers](https://abratabia.com/native-wrappers/)); WKWebView runs JavaScript with the JIT like
  Safari ([Construct, Boosting iOS performance with WKWebView](https://www.construct.net/en/blogs/construct-official-blog-1/boosting-ios-performance-855));
  Android's system web view varies by device ([Capgo, animation performance in Capacitor](https://capgo.app/blog/ultimate-guide-to-animation-performance-in-capacitor-apps/));
  a Phaser game that ran fine on desktop broke in a Capacitor APK at a 2560x1440 canvas
  ([Phaser forum](https://phaser.discourse.group/t/phaser-3-capacitor-android-apk-white-screens-texture-rendering-failures-and-orientation-issues/15571)).
- APPLE, verbatim ([App Review Guidelines](https://developer.apple.com/app-store/review/guidelines/)): 2.5.2 "Apps should be
  self-contained in their bundles... nor may they download, install, or execute code which introduces or changes features
  or functionality of the app". 4.2: "Your app should include features, content, and UI that elevate it beyond a
  repackaged website." 4.2.3(ii): "If your app needs to download additional resources in order to function on initial
  launch, disclose the size of the download and prompt users before doing so." (4.2 and 4.7 were read through a summary
  of the page, not verbatim; 2.5.2 is verbatim.)
  WHAT THAT MEANS FOR US: the game's CODE ships inside the app, never fetched from the web site at run time, and the shell
  is the app, not a link to the site. That needs a build that can say "these are the code files" (s5 road R5).
- GOOGLE PLAY ([Android App Bundle FAQ](https://developer.android.com/guide/app-bundle/faq?hl=en);
  [Play Console size limits](https://support.google.com/googleplay/android-developer/answer/9859372)): a base module of
  at most 200 MB compressed; asset packs (Play Asset Delivery) of 1.5 GB each; at most 4 GB to any one device.
  WHAT THAT MEANS FOR US: the site is 895 MB in 16,126 files (THE SITE SERVES gate's L1, this round). The code (s3: the core
  is 20.3 MB) fits a base module; the pictures and sounds go in asset packs.
- THE WEB PORTALS: CrazyGames, "initial download size ≤ 50MB... ≤ 20MB" for the mobile homepage, "a maximum total file
  size of 250MB... a file count limit on 1500 files" ([CrazyGames technical requirements](https://docs.crazygames.com/requirements/technical/));
  Poki, "Target an initial download size under 8 MB... Remove all development tools, debug code, and testing artifacts
  before publication" ([Poki requirements](https://sdk.poki.com/requirements)).
  WHAT THAT MEANS FOR US: our door is 4.0 MB before NEW GAME and 20.8 MB in 91 files in the 20 s after (THE STOPWATCH LINE),
  inside CrazyGames' 50 and near its 20; the whole site is 10 times its file count. A portal build is the game's six pages
  and what they load, never the workshop.

HOW TO CHANGE A LIVE CODEBASE WITHOUT A REWRITE:
- The strangler fig: build the new around the edges of the old, in frequent releases, and the users never see a migration
  ([Martin Fowler, Strangler Fig](https://www.martinfowler.com/bliki/StranglerFigApplication.html);
  [Microsoft Azure, Strangler Fig pattern](https://learn.microsoft.com/en-us/azure/architecture/patterns/strangler-fig);
  [AWS, strangler fig](https://docs.aws.amazon.com/prescriptive-guidance/latest/modernization-decomposing-monoliths/strangler-fig.html));
  Fowler on mobile apps: incremental "can be preferable to the classical 'rewrite from scratch'"
  ([Fowler, Strangler Fig with mobile apps](https://www.martinfowler.com/articles/strangler-fig-mobile-apps.html)).
- The characterization test (Michael Feathers, Working Effectively with Legacy Code): "document your system's actual
  behavior; not... the behavior you wish your system had"; record a run, compare every later run to it, mask what varies
  ([Wikipedia, Characterization test](https://en.wikipedia.org/wiki/Characterization_test);
  [InfoQ, characterization testing](https://www.infoq.com/news/2007/03/characterization-testing)).
  THIS ROUND USED BOTH: one module moved (the fig), proved by a before-and-after run of the same page (the golden test, s5).

## 2. THE FINDING THAT PROVES US WRONG

THE ENGINE SYNC LAW SAYS "ONE CANONICAL BODY PER MODULE". THE GAME HAS 172 PASTED MODULES, AND FOR SIXTEEN DAYS NOTHING
COULD SAY WHETHER THEY STILL MATCHED. The keeper that checks them (tools/bohemia_city_module_resync.py) stopped on its first
odd banner (bohemia_followers.js) and exited before it reported; INLINED FRESH has been red and quarantined since 11/10 for
"the resync tool itself fails". Fixed this round (s6), the keeper reports: 146 pasted, 140 fresh, and SIX NOT: in three the
city plays a function its engine file does not (bohemia_hostiles.js `words`, bohemia_quirk.js `lineFor`,
bohemia_ask_spoken.js `spokenFor`; for hostiles the engine file carries WORDS' 10/24 Spanglish rate, rule 143a, "about 1 in
8 (it was 2 of 6)", and the city still plays the old one), and three differ in comments only. A publisher's engineer finds
this in an hour: the engine says one thing and the game runs another. That is exactly what Paolo means by "things don't
link together".

## 3. THE CODE AS IT IS (main 9f1b4b65a, before step one; numbers from tools/bohemia_publisher_read.js)

THE FILES. 634 code files on disk (slices/ 338, engine/ 296); 358 code modules, 10 data tables written as .js (the city
tiles, 1.5 to 4.8 MB a file on 7 to 18 lines). THE CORE (four big pages, the demo being the alpha's cut, and the 104 scripts they load)
is 108 files, 20.3 MB. The site publishes 62 pages; the game a stranger plays is about six of them (the demo or the alpha, the city world,
the fight, the settlement screen, the spoils, the VOTE tab in the alpha).

THE BIGGEST: BOHEMIA_RUN_CURRENT.html 21.5 MB (generated, never loaded: tools/bohemia_publish_list.js NOT_LOADED);
BOHEMIA_CITY_WORLD.html 6.5 MB; BOHEMIA_ALPHA_0_9.html 6.4 MB; BOHEMIA_VOTE_CURRENT.html 6.2 MB (never loaded); the city
tile tables 4.0 to 4.8 MB each; BOHEMIA_TARGET_SCREEN_JUDGE_7_26_26.html 4.8 MB.

THE FIVE BIG PAGES (rule 495(c)'s list):

| page | size | lines | code | comments | patches named | blocks | hook lines | overrides | scripts loaded |
|---|---|---|---|---|---|---|---|---|---|
| the fight | 1.3 MB | 14,057 | 714 KB | 448 KB | 112 | 29 | 428 | 3 | 17 |
| the alpha | 6.4 MB | 43,100 | 1,465 KB | 1,169 KB | 187 | 34 | 362 | 0 | 19 |
| the demo (cut of the alpha) | 3.9 MB | 43,381 | 1,467 KB | 1,180 KB | 187 | 34 | 362 | 0 | 19 |
| the city world | 6.5 MB | 96,505 | 2,305 KB | 2,901 KB | 630 | 151 | 1,787 | 16 | 49 |
| the settlement screen | 0.7 MB | 6,739 | 392 KB | 210 KB | 125 | 57 | 400 | 0 | 49 |

What the columns mean: a PATCH is a named marker in a comment (`__THE_MAP_STANDS_UP__`); a BLOCK is its opening line
(`/* ==== __NAME__`); a HOOK LINE is a line outside the patch's own block that carries its name, a later fix reaching back
into older code; an OVERRIDE is a function declared twice at the top level or assigned over (`render = function`), where the
newest copy silently wins. The most-hooked patches: the city's A_RETREAT_GETS_HIM_AWAY (17 lines), THE_HOUSES_STAND_UP_CLOSE
and THE_MAP_STANDS_UP (16 each); the fight's ARMORY_THREE (34) and THE_STAFF_FIGHT_TOO (25); the settlement screen's
CAMP_TWO (26). The city's overrides: `render` assigned over 4 times, `crewBillNight` 2, ten more once.

READ THIS: THE CITY WORLD IS 43 PERCENT COMMENTS (2.9 MB of 6.7). The comments are the studio's reasoning (rulings,
measurements, post-mortems), which is valuable and belongs in records/ and git, not in the file the phone downloads and a
reviewer opens. The alpha's 3.6 MB of strings are mostly ONE: `COMBAT_B64`, a whole old fight page ("Dead Eye Dial — Aim
Build", 2.0 MB decoded) base64-encoded inside the alpha (the demo cut already drops it).

THE COPIES (a function body of 100+ characters, comments out, whitespace folded):
- INLINED: 172 (module, page) pairs, 1,423 function bodies carried twice: an engine or slices module pasted whole into a
  page (the ENGINE SYNC way). The city world carries 146 of them (bohemia_feedstream.js 48 bodies, agents 37, towns 33,
  district_kit 32, people 32, homebases 31...); the alpha carries 31 of the 66 in bohemia_engine.js. None is loaded twice.
- PASTED: 41 hand copies no module carries: the same `hz` and `rngOf` hash in four interior modules (big_inside,
  casino_floor, flood_tunnels, parking_garage), `hash` in arena, aftermath and freeway_boards, `esc` in four, `hash32`,
  `needOk`, `dirTo`, `ls`, `el`, `fill`, and 25 one-or-two-helper pastes of a module into the city.
- NAME FORKS (one name, two bodies, two core files; listed, never ratcheted): 5 (`fogSeen`, `dirOf`, `ease`, `walkSay`
  between the city and the fight; `rigFrame` between the alpha and the city).

DEAD CODE:
- 254 of the 634 code files (57.6 MB) are not on the site at all: 141 are named only by gates or tools, 109 (0.95 MB) by
  nothing in gates, tools or the game, 4 live on only as a pasted copy.
- Of 8,450 functions in the core, 70 are never named again anywhere in the core (an upper bound: a name built at run time
  would be missed). Checked by hand: the alpha's `warmTheFight`, `abortEncounter`, `renderWordmark`; the fight's
  `mancInstall`. The city has 38 of them, the alpha 12, the fight 7, the settlement screen 3.

WHAT LINKS TO WHAT: the pages talk through frames and globals. The alpha names 13 other pages and reaches into a frame by
name 14 times; the city reaches into its parent 40 times; the pages post 146 messages between them; the city sets 230
`window.__X` globals, the alpha 137, the settlement screen 81. A reviewer has to read three files to follow one tap.

## 4. THE GATE (rule 495(c)): THE PATCH LAYERS ONLY GO DOWN

gates/the_patch_layers_only_go_down_gate.js, in the suite, about 30 s, no browser. It runs the census and holds every number
to gates/BOHEMIA_PATCH_LAYER_RATCHET.json: R1 blocks, R2 hook lines, R3 overrides, each per big page; R4 inlined pairs, R5
pasted copies, R6 loaded twice. A number above its ratchet is red with the fix in the message ("fold the fix into its owning
module, or retire an older patch beside it"; "load it with <script src> instead"). A number below is green and says LOWER
IT; `--tighten` lowers the ratchet (never raises it). The counting is a pair, not a function, for pasted modules ON PURPOSE:
a lane adding a function to a module already pasted in costs nothing, pasting a module into one more page costs one, so
the gate never blocks honest work in a module and always blocks a new paste. P1 to P3 plant a block and two hooks, two
overrides, a copy, a pair and a double load, and each reads. 10/0 at its first run; the ratchet came down this round
(inlined pairs 173 to 172).
ITS FIRST CATCH, BEFORE IT LANDED: in the twenty commits main took during this round, ECONOMY FOUR's BUILD 11/27zt (2e5ba3130)
added a block, __A_PLACE_EARNS_OR_GOES_DARK__, and five hook lines to the city world (151/1787 to 152/1792); the rebased run
was red for exactly that. The gate did not exist when it shipped, so the ratchet is set from the main this lands on (d136c8af9
plus this commit): FIGHT 29/428/3, ALPHA 34/361/0, DEMO 34/361/0, CITY 152/1792/16, SETTLEMENT 57/400/0; copies 172, 41, 0.
From here a block like that is red with the fix in its message.

## 5. STEP ONE: THE ENDING LOADS FROM ITS FILE (game identical, proved)

WHY THIS ONE: engine/bohemia_ending.js (149 lines) sat pasted in the city world byte for byte, no gate names it, nobody
edited it in the visible history, and the game calls it in exactly one place, inside a function that runs later
(`BohemiaEnding.endingFor(ctx)` at the city's day end).
THE CUT: the city's main script element runs 79,150 lines (1978 to 81128). It is cut in two around a plain
`<script src="../engine/bohemia_ending.js">`, so the module runs in the same place and order. THREE THINGS CHECKED BEFORE
THE CUT, each measured: (a) the cut is at depth 0, between two modules, in a comment; (b) the element has no `'use strict'`
at its top (the overmap's is inside its own function), and the module carries its own; (c) HOISTING: of the 1,099 functions
declared after the cut, 17 are named before it, and every one of those 26 places is inside a function that runs later; the
only two that run while the page loads are a local function of the same name (`advance`, line 12481) and its own object.
THE ROOT TOO: tools/bohemia_city_ending_patch.py "self-heals" by pasting the module back when its copy is gone; it now
knows the tag (MOD_TAG) and its body writes the tag, never the copy. Run on the new page: "already applied", byte-identical.
THE GOLDEN TEST (Feathers' way; the script is in this session's scratchpad, the method is here): the city world booted
twice in Chromium, the old page and the new: 3,333 window names, the same; 200 `Bohemia*` modules and their APIs, the same;
`BohemiaEnding.endingFor` on four days, the same answers; the same 22 console lines; 64 scripts asked for before, 65 after,
the one new one engine/bohemia_ending.js. THE GAME: THE WHOLE LOOP PLAYS 11/0 (title, a town, the map, a road event, a
fight, the victory, a reload); COLD BOOT 11/0; DEMO BUILD 25/0; PAGES PUBLISH green (the module is on the list through the
city); ENGINE SYNC holds (19 modules, zero drift); THE PATCH LAYERS ONLY GO DOWN 10/0.

## 6. WHAT STEP ONE FOUND (and fixed at the root where it was mine)

- THE KEEPER COULD NOT FINISH. tools/bohemia_city_module_resync.py's fallback cut a module from its banner to the NEXT
  module's banner; bohemia_followers.js closes with `/* ==== /engine/... ==== */`, so the cut ran 417,750 bytes and the tool
  refused and exited, every run, for every lane. FIXED: the cut stops at the module's own closing banner first. INLINED FRESH
  went from 0 passed / 1 failed to 2 / 1, and its one red is now the real drift (s2); its red-debt line says so.
- A CHECK WAS WRITING THE GAME. gates/banner_gate.js's "the keeper RUNS" leg ran the keeper WITHOUT --check. The moment the
  keeper could finish, one run of the gate rewrote three pasted modules in the city world (the hostiles' bark lines changed in
  the working tree). Caught by comparing the file after the run, and restored byte for byte. FIXED: the leg runs the keeper
  with --check and counts "started and reported" (exit 0, 1 or 2 with its report line) as alive. BANNER 11/3 to 12/2; the two
  reds left are its own (five modules pasted behind banners the sweep cannot read: ground, kept, origins, world_seed,
  world_state). The overmap keeper has no --check and writes when its module moved: named, not touched.
- NOT MINE, NAMED: THE SITE SERVES WHAT THE GAME LOADS is red on L4: the loop asks for 13 files under slices/rig_mix/ (the
  map's packed people sheets, town_2.png, caravans.png, cartel.png...) that the publish list does not ship, because the
  city builds those names from rig_mix/index.json at run time. ON THE LIVE SITE THE MAP'S PEOPLE NEVER GET THEIR PACKED SHEETS
  (the stand-in look stays). Owners: CHARACTER 3 (the packing, f73ddbad4) and PLUMBER 8 (the list); the fix at the root is
  the loader naming the folder ('rig_mix/' + name), which the list's rule 3 already ships whole.

## 7. THE ROAD (small safe steps, the game identical after each; never a big rewrite)

Each step: one module or one patch, a golden test before and after, the owning lane told, the ratchet lowered in the same
commit. Cold code first (nobody editing it that round), hot code when its lane asks for it.

R0 COUNT IT (done this round): the census, the gate, the ratchet.
R1 THE PASTED MODULES LOAD FROM THEIR FILES. 172 pairs. One a round at first, then batches once the golden test is a tool.
   The six drifted ones wait for their owners (WORDS for hostiles; the quirk and ask_spoken owners) to say which body is
   right; then they load from the file and the drift cannot come back. As each leaves, its paste tool learns the tag
   (the ending's patch tool is the pattern) and the keeper has one less job; when the last one leaves, ENGINE SYNC is
   enforced by the browser itself: there is only one file.
R2 THE HAND COPIES GO TO ONE HELPER. `hz`, `rngOf`, `hash`, `esc` and the rest (41) into one small shared module the pages
   load first (a seeded-hash and an html-escape module). Needs the pages' script order: one page at a time.
R3 THE PATCH BLOCKS FOLD INTO THEIR SYSTEMS. Per page, the most-hooked first (the city's A_RETREAT_GETS_HIM_AWAY, the
   fight's ARMORY_THREE, the settlement's CAMP_TWO): the block and its hooks become one function in the module that owns
   the system, the hooks become calls. The overrides first of all (the city's four `render = function`), because the
   newest copy silently winning is where bugs hide.
R4 THE DIARY MOVES TO THE RECORDS. The long comment essays (2.9 MB in the city) become one line in the code plus the
   record they came from. Pages shrink by about a third; the reasoning is kept, in git and records/.
R5 A BUILD, AND THE PAGES BECOME SHELLS. tools/bohemia_publish_list.js already computes what the game loads; it grows into
   the build that writes dist/: the game's pages, their modules, minified, one folder. The demo cut and RUN_CURRENT become
   build outputs, not committed source. dist/ is what a portal gets (under 1,500 files) and what the app bundles.
R6 THE APP. A Capacitor shell around dist/ (the code inside the bundle, Apple 2.5.2), the pictures and sounds in asset packs
   (Play Asset Delivery; iOS on-demand resources), the saves through the app (the brief: "the app and the publisher hold
   the saves"). PLUMBER 8's iPhone budget (768 MB of live pictures) is the app's budget too.
R7 THE PUBLISHER'S PACKET. A README a stranger follows (run it, build it, test it), the module map (this census, regenerated),
   the licence list of every font, sound and pack, the gate suite as the test plan, the dead files (254) moved out of slices/
   and engine/ into archive/ once nothing names them.

## 8. WHAT I COULD NOT CHECK, SAID OUT LOUD

- The 70 never-named functions are candidates, not proven dead: a name built from strings at run time would be missed.
  Four were checked by hand. None was removed this round.
- The hoisting check reads the code, it does not run every path; the golden test and the whole loop cover the boot and the
  loop, not every screen. The ending itself runs only at a demo day's end; its answers were compared directly (s5).
- The research on publisher reviews is consultants' writing, not one standard; the store and portal rules are the
  platforms' own pages (Apple's read in this session; Capacitor, CrazyGames, Poki, Google and Fowler through search, their
  hosts blocked from this container).
- The visible git history is 50 commits (this clone), so "nobody edited it lately" means since 17 hours before this round.

## ROUTED
- COORDINATOR: this record; the ask row 782 is IN FLIGHT; the road (s7) is the order of the next rounds of this lane.
- WORDS: bohemia_hostiles.js `words`: the city plays the old Spanglish rate, the engine file has your 10/24 one; say which.
- PEOPLE (and whoever owns bohemia_quirk.js `lineFor` and bohemia_ask_spoken.js `spokenFor`): the city plays a different
  body than the engine file; say which is right, then the module loads from its file (R1).
- CHARACTER 3 and PLUMBER 8: slices/rig_mix/ is not on the site (13 files the loop asks for); name the folder in the loader.
- EVERY LANE (rule 495(e)): a new patch block, a new hook line, a new override, a new paste is red now; fold the fix into the
  module that owns it, and say in the commit where the cause was.

## 9. ROUND 2 (11/28, the routine "PLUMBER 9: the first safe steps"): R1 BEGUN, AND TWO TOOLS SO EVERY STEP IS CHECKED THE SAME WAY

THE TOOLS. tools/bohemia_golden_page.js is the golden test of s5 as one command: the page booted from a git ref (every file through
`git show`) and from the working tree, compared on every window name and type, every Bohemia* API's keys and the source of each of
its functions, the errors and any probe. Proved both ways: nothing changed reads THE SAME GAME on the fight and the crew screen; one
planted key on BohemiaBossEntrance reads A DIFFERENCE and names it. tools/bohemia_unpaste_module.js is R1 as one command: it takes a
pasted copy out only if F (byte for byte once, banner before, none left for the keeper), D (depth 0), S (no strict prologue) and H
(nothing above the cut or in the module names, while the page loads, a function or var declared below; scope-aware) all hold, and
lists the paste tools and gates that name the module. `--scan` on the city world: 114 of 146 pasted modules pass today.

MAIN WAS RED ON THIS GATE WHEN THE ROUND OPENED (R5 42 > 41): STAFF 3's new slices/bohemia_crew_camp.js (688334b4e) carried a copy of
bohemia_boss_entrance.js's html escape that nothing called. Deleted (an unused copy is not folded, it goes). The gate's message had
named the biggest copy as "the newest": the ratchet now keeps the names behind its numbers and a red names the new block, the patch
whose hooks grew, the new override or copy.

THE MOVES (each its own commit; each THE GOLDEN PAGE on the city world, the same game; the ratchet lowered in the same commit):
engine/bohemia_ladderwalk.js (no paste tool; LADDER WALK 43/0), engine/bohemia_blackbox.js and engine/bohemia_packs.js (each pasted by
a "self-healing" patch tool, tools/bohemia_city_feedback_patch.py and tools/bohemia_city_pack_patch.py, taught the tag the way the
ending's was; run on the new page, both left the city and the alpha byte-identical). Round end: THE WHOLE LOOP PLAYS 11/0, COLD BOOT
11/0, PAGES PUBLISH 30/0 (all three modules on the site through the city), DEMO BUILD 25/0, ENGINE SYNC holds.

A FINDING THAT PROVED MY OWN CENSUS WRONG: moving packs made R5 go UP by one on the same code. The hash `h` is copied in
bohemia_packs.js, bohemia_wildlife.js and bohemia_hostiles.js; while the city pasted packs, the census filed that copy under the
page's pairs, and it surfaced as a "new" hand copy once packs loaded from its file. A body in two modules is now a hand copy between
them whatever pastes them. Re-measured on every commit of the round with the truer count: hand copies 99 -> 98, pairs 160 -> 157, never
up. The ratchet is that count (157 pairs, 98 hand copies); the 41 of s3 undercounted by 57 copies hidden between modules. And --tighten
had written the names while a leg was red, which hid the new copy from the next run; it refuses now.

WAITING ON OTHERS, NAMED: bohemia_reach.js is READY but THE ONE RULER lists the city world as a carrier of METRES_PER_BLOCK and
METRES_PER_MINUTE, which come from the pasted reach: the carrier is the module once it loads from its file, so that list wants the
module, with the gate's owner. bohemia_claims.js and bohemia_company.js are READY but their gates check the module's text is inside the
city page ("ships in the walked city, verbatim", S1 of CHECK THE CLAIM): re-aimed to "the city loads it" with their owners, they move.
The six drifted copies (s2) wait for their owners' word. The `h` hash in three modules is R2's first job, with hostiles' owner (WORDS),
since hostiles is one of the drifted six.

## 10. ROUND 3 (12/1, the routine "carry on rule 495: the road's safe steps, the patch layers only going down, one owner per hook")

MAIN WAS RED ON THE GATE WHEN THE ROUND OPENED, FROM FOUR LANES' WORK SINCE ROUND 2 (156 commits). ONE OWNER PER HOOK: the gate now
looks every new block, grown hook, override and copy up in git (the newest commit that changed how often it is in its file) and prints
the lane and sha beside it. What it says on main, 12/1:
- R2 THE FIGHT 448 > 422: THE_DOG_ON_HIS_BELT +22 and THE_WAY_OUT +4 (COMBAT SEVEN d91f4f80d, BUILD 11/30i), THE_GOOD_TILE +5 (COMBAT
  SEVEN 1c4979e60). Read: most are one-line calls into the dog's own section of the fight (letGo, dogTiles, dogWants...), each tagged
  with the patch's name; the fold the gate asks for is that section as a module the fight loads (slices/bohemia_fight_dog.js), the
  calls naming it, the tags gone because the call says who owns it.
- R2 THE ALPHA AND THE DEMO +1: THE_CAMP_OPENS (STAFF 4 9db61f0f0), a comment pointing at the end screen's line.
- R1 THE SETTLEMENT SCREEN 58 > 57: THE_STARS_READ_IN_THE_HALL (CHARACTER 6 fa66eb27f), a new block.
- R5 99 > 98: `fill` written a third time, in slices/bohemia_camp_moments.js (STAFF 4 9db61f0f0); the same three lines are in
  bohemia_bosses.js and bohemia_ui_materials.js. The fold: one small text module (fill, esc) the pages load first; two of the three are
  loaded outside the browser by gates, so it needs those harnesses too: STAFF 4 with R2's helper.
Gone since round 2, by other lanes: the fight's three overrides (3 -> 0) and one of its blocks.

WHERE A CAUSE WAS MINE: the census read an opener that names its lane before the marker ('/* ==== CHARACTER 6 __X__') as hook lines and
no block. Fixed. The ratchet moved ONLY for the 13 blocks that were already on its tree and are now read as blocks (the alpha and the
demo: ENTER_ZOOM, FIRST_FIGHT_TEACHES_THE_BEAT, HEAL_IS_WARM, LOOT_KEPT; the city: CARD_SURVIVES_A_STEP, CONTACT_FIGHT twice,
ENTER_ZOOM, FIGHT_KNOWS_DAY, PLATE_COSTS_TAPE, SAVE_BEFORE_THE_BELL, THE_WALK_IS_A_FIGHT, YOU_CAN_START_IT), never for a block added
since: CHARACTER 6's stays new debt with its owner. (A first pass shifted it for CHARACTER 6's too; caught by its unnamed red, redone.)

THE MOVES (each its own commit, THE GOLDEN PAGE the same game, R4 lowered by hand because --tighten waits while any leg is red):
engine/bohemia_resort.js and engine/bohemia_casino.js load from their files (157 -> 155 pasted-module pairs). Round end: THE WHOLE
LOOP PLAYS 11/0, COLD BOOT 11/0, ENGINE SYNC holds, INLINED FRESH 2/1 and BANNER 12/2 their old reds. PAGES PUBLISH 29/1: the site is
902 MB of its 900 on main; both modules were already on it through the page's banners, so these moves add nothing (PLUMBER 8's cap).

A CORRECTION TO s6: the 13 slices/rig_mix/*.png the loop asks for are a DESIGNED 404 (CHARACTER 3, f73ddbad4, the publish list's
DEAD_KINDS): when the packed atlas is fresh the map still asks for each whole sheet and reads the 404 as "use the atlas". So the people
are drawn, and s6's "the map's people never get their packed sheets" was wrong. It is still a symptom used as a signal (rule 495(a)): 13
failed requests on every phone, and THE SITE SERVES red on L2/L4. The root fix is in the map's loader: read
slices/rig_mix_packed/index.json first and never ask for a sheet the atlas holds. CHARACTER 3's.

NEXT (R1): the 108 READY modules that a paste tool names; teach each tool the tag first. The biggest single step is
tools/bohemia_city_work_patch.py, ECONOMY's refresh tool: it cuts and re-pastes ten riders (work, parties, powerbuild, stayed, ownpower,
hunger, owing, lend, barter...) on every run; taught to skip a rider the page loads by tag, all ten can move.

## 11. ROUND 4 (12/4, PLUMBER NINE B carrying the job): ECONOMY'S RIDERS LOAD FROM THEIR FILES, AND TWO STALE READERS OF THE CODE

THE NEXT OF ROUND 3 WAS ECONOMY'S PASTE TOOL. tools/bohemia_city_work_patch.py keeps 14 riders (work, parties, powerbuild, stayed, ownpower,
hunger, owing, lend, backhouse, pumps, pockets, barter, cells, heir) on the city world. Teaching it to skip a rider loaded by tag found the
cause it had been hiding:

THE TOOL RE-ORDERED THE CITY EVERY TIME IT RAN (measured on main cb6701e27, where this round began). It cut every rider and re-pasted all 14 as one
block before the economy's banner. Other lanes' tools have since landed five modules between the riders (livingmap, homebases and lotbuild
after parties; acts and heirs after cells), so one run, as its own header told its owner to run it after editing a module, moved those five
above work and parties: 4,260 lines moved, a different load order nobody asked for (proved by running it on a clean tree and diffing;
reverted). Fixed where it lived: a pasted rider is refreshed IN PLACE between its own banners; a rider loaded by its tag is left alone; a
rider both tagged and pasted is refused; a missing one is put back as its tag before the economy's banner, in RIDERS order. Run on main the
new tool changed one blank line.

THE MOVES (each its own commit; THE GOLDEN PAGE on the city world after each, then once for the whole round against origin/main 785fc5fdb:
3,401/3,401 window names, 210/210 Bohemia APIs with every function's source, 17/17 errors, 16 new script requests, nothing gone; probes of
each moved global's keys the same):
- work, parties (35,661 bytes); powerbuild through cells, eleven (119,826 bytes); heir (8,400 bytes): all 14 riders. The tool, run after:
  "14 riders loaded from their files, nothing to do".
- acts and heirs (45,750 bytes, DYNASTY's; no paste tool, the module keeper refreshed them): they sat between cells and heir, so the riders
  are now ONE RUN of 17 tags under one note (powerbuild ... heir), and work + parties a run of two.
- The city world: 6,816,800 -> 6,608,469 bytes, 4,173 lines out; R4 (pasted-module pairs) 155 -> 139, lowered by hand in each commit
  (--tighten waits while R2 and R5 are red with other lanes' names: COMBAT 8, CHARACTER 7, JOBS 3, UI SIX's hooks; CHARACTER 7's fill).

THE UNPASTE TOOL, TWO FIXES OF MY OWN. (1) bohemia_work.js was refused as 'another banner left': the keeper had pasted it with a blank line
before its closer, so the closer was not 'the next line'; it is now the next non-blank line. (2) Modules side by side became a ladder of
empty script elements holding only this tool's note (resort/casino, ending/blackbox from earlier rounds): a cut that leaves its element
holding only the note now joins the run of tags above it, a cut that leaves nothing after it opens no element, one note heads a run, and
--tidy joined the two old ladders (743 bytes, THE SAME GAME).

THE GATES THAT READ ONLY BANNERS (rule 495(a): a stale check comes back to the truth, never loosened). BATTERY WORTH and FOLD CARRIES ("every
spliced module block is opened once and closed once", the riders read out of the tool), EVERY POCKET ("the pockets module is inlined") and
HEIRS leg 5 (the city's copy byte for byte) would go red the moment a module loads from its file, with the game the same. One helper now
answers the question they all ask, gates/bohemia_on_the_page.js: is this module on the page EXACTLY ONCE, by its file's tag or by one opener
and one closer, never both. The four read it; HEIRS keeps its byte check for a pasted copy. Before and after the moves, the 26 gates that
name a rider (exit code, pass and fail counts) and the four that name acts/heirs: identical, line for line. Their reds are main's (the dead
day card in eight of them, the act flip in HEIRS and ONE THEN HEIRS, and the rest named in their own output), none from this round.

A FINDING THAT PROVES A READ OF THE CODE WRONG: THE ENGINE CENSUS DID NOT KNOW A PAGE CAN LOAD A FILE. gates/engine_census_gate.js printed
'0 loaded as a FILE by a reachable slice (the game inlines, it does not fetch)', a hard-coded line true on 9/11, and sorted modules by banner
or by their lines in the pages; a module loaded by <script src> has neither and read as 'code NOWHERE in the shipped game'. Measured on this
tree: 80 engine modules are loaded as files by reachable slices: the 16 of this round and 64 that other lanes have loaded that way (the
city's band_stands, job_pay, place_book, town_clock; the camp's renown, arena, wages, long_injury...). The census was calling 66 live
modules absent; the road's R7 (the publisher's packet: dead files out of engine/) would have archived running code from that list. Now 80 by
file, 94 inlined with the marker, 54 present without it, 75 absent: 228 of 303 carried, not 162. Its one red was four NEW ORPHANs on main;
bohemia_fight_start.js is loaded as a file, so three are left (bohemia_bq_tests.js, bohemia_quest_runtime_tests.js, bohemia_watch.js).

ROUND END (this tree): THE WHOLE LOOP PLAYS 11/0, COLD BOOT 11/0, ENGINE SYNC holds (19 modules, zero drift), INLINED FRESH 3/0 (122/125 fresh;
it was green on main too), BANNER 12/2 (its old reds: five modules behind a banner the scanner cannot read, not these), PAGES PUBLISH 30/0
(899 of 900 MB: the city page is 208 KB lighter and every moved module was already published, rule 512(c) budget), THE SITE SERVES WHAT THE
GAME LOADS --quick 5/0, DEMO BUILD 25/0, VOTE TAB 66/0, THE PATCH LAYERS 9/2 (R2 and R5 others', named; R4 139 = its ratchet).

RULE 512 (12/4, small, light, anywhere): moving a module to its file costs one request on a page's first load and saves its bytes every time
another page pastes the same module (none of these 16 is pasted elsewhere today); the bytes before NEW GAME are unchanged. R5 (the build)
is where the two meet: dist/ bundles and minifies what the pages load, so a phone gets one small file, and a reader gets one module per file.

ROUTED (round 4):
- LIFE+CITY (owner of tools/bohemia_city_livingmap_patch.py): it refuses on main, 'the track list anchor resolves 0 times': the line it
  rewrites became __NO_ROUTE_LINES__'s; it writes nothing (safe), but it cannot refresh the living map. Teach it the line as it is now, or the
  tag: livingmap is READY to load from its file. I taught it the parties module's new spot (its insert anchor) so a missing living map has
  somewhere to go.
- ECONOMY: your 14 riders load from their files now; edit engine/ and it is in the game. tools/bohemia_city_work_patch.py only puts a tag
  back if something took it out; a new rider goes into RIDERS and the tool adds its tag.
- DYNASTY: acts and heirs load from their files (rule 510 made one act; what becomes of the act flip is yours, and the five HEIRS reds with it).
- Owners of bohemia_bq_tests.js, bohemia_quest_runtime_tests.js, bohemia_watch.js: name or retire (ENGINE CENSUS's red).

THE GATE BEFORE EVERY SHIP (rule 507(c)), TWO FIGHTS AND TEN TOWNS, solo: this build 7/1, main (785fc5fdb's pages) 6/2. The one red is
main's: L1, five towns after the first pair add documents (17 -> 21 on both); main is also red on L2 (heap 124 -> 135 MB) where this build
is green (123 -> 124). PLUMBER 11/12's. Shipped as BUILD 12/4u - THE MONEY CODE IN ITS OWN FILES; VOTE plumber9-the-money-code-its-own-files-12-4.

## 12. ROUND 5 (12/4, PLUMBER NINE C carrying the job): ONE ACT AT THE ROOT (ask row 867), AND 38 MORE MODULES LOAD FROM THEIR FILES

THE COORDINATOR'S WAKE BROUGHT TWO JOBS: the handoff's NEXT (the READY modules, livingmap/homebases/lotbuild first) and EYES FOUR's ask
row 867 (rule 510, the game is ONE ACT: take the dead three-act code and words out at the root; his records and laws left alone; the
game plays the same). Two commits, each THE GOLDEN PAGE before and after.

ONE ACT (commit 1). EYES FOUR read the director's FOLD A GENERATION panel as dead ('not in the DIRECT tab'). MEASURED IN THE BROWSER, IT WAS
NOT: dirRender() drew it under both the STANDING and the TOWN SIZES chips (main: fold true, button true on both; this tree: false, false;
the first screen EYES read was CUTSCENES). Taken out where it lived:
- slices/BOHEMIA_ALPHA_0_9.html __DIR_FAMILY__: dirFoldRow, its BOHEMIA_FOLDED listener and its call (3,781 bytes); the demo re-cut from
  the alpha by its tool, never by hand.
- slices/BOHEMIA_CITY_WORLD.html __CITY_FAMILY__: the BOHEMIA_FOLD_GENERATION door on the message seam (its only sender is gone);
  tools/bohemia_city_family_patch.py no longer writes it. KEPT, on purpose (rule 510(a), the generations fold into the nation game): ctFold,
  ctGenLoad, engine/bohemia_standing.js inherit and legendOf; gates/faction_between_gate.js T4 to T10 still hold them.
- slices/bohemia_bosses.js actOneCheck: the RISE 'ACT ONE' over him when THE MIDWIFE's first birth is vouched. The milestone itself
  (S.actOne, 'bohemia:act-one-closes') kept: how he played decides his nation (510(d)).
- The day's recap 'this generation: N buildings up': WORLD 24 (a79b174c0) changed it to 'since you came' in the same hour; the rebase kept
  theirs and my century_record B5 re-aim with it (it draws only when MAP_DAY_RECAP is on, off since __NO_DAILY_RECAP__). The family card 'NOT MARRIED / BY THE END OF ACT
  ONE' -> 'NOT YET' (page and tools/bohemia_city_family_events_patch.py). The settlement's ruin refusal 'Nothing stands on a ruin this
  generation.' -> 'Nothing goes up on a ruin.' (page and tools/bohemia_settlement_build_patch.py; not reachable while BUILD_TAKE_ON is false).
- THE EIGHT CARDS: read against the triage file, 6 never render (dynasty-act-state, dynasty-heirs-on-entry, dynasty-company-inherits,
  dynasty-flip-at-crisis, dynasty-animal-era are gray; grok-first-crisis is green). The 2 that render were re-worded in place, the thing and
  the id kept, a note on each: bosses-the-soil-11-29 ('THE BOSS AFTER THE MIDWIFE'), bestiary5-the-old-order-11-30 ('later in the game',
  'the later road fights': THE OLD ORDER spawns by phase, first to late, never by act).
- LEFT, ROUTED: the 'act one' designer notes in records/target/bb (bohemia_enemies.json 'why' x14, feed_world.json, roster.json,
  fight_reasons.json): never drawn, owners BESTIARY and WORDS, as EYES routed them; BESTIARY 7 edited bohemia_enemies.json this sweep.
- Checks re-aimed to the truth (rule 495(a)): faction_between T12 to T14 clicked the fold button (asked twice, met the thumb) -> T12 asserts
  STANDING and TOWN SIZES draw with no fold and no dirFoldRow on the page. It sits behind main's own red: faction_between throws at M (a
  tainted canvas) before T, on main and here alike (78/4, the same four), so T12 was proved by its own probe, not by the gate run.
  century_record is 15/3 on main and here (B3/B4/B5: the build-by-thumb deed and the recap card that no longer draws).

38 MODULES (commit 2). engine/bohemia_district_kit.js and its 35 lot kinds (apartment ... terminal: pasted by the 7/22 district art patch
into the alpha's old CITY_B64, so no tool pastes them into the city world any more), then homebases and lotbuild, each by
tools/bohemia_unpaste_module.js (F D S H), the lot kinds one run of 35 tags, homebases and lotbuild joined to the riders' run (--tidy, one
empty element). City world 6,617,989 -> 5,982,748 bytes (on the tree it was cut from).
A FINDING: INLINED FRESH WAS RED ON MAIN BECAUSE THE CITY HAD LOST A BUILDING. BOSSES TWO (2e6cb4fba) added the SEED STORE to
engine/bohemia_lotbuild.js; the city's pasted copy never got it (9 lot kinds against the engine's 10). The keeper put the engine's body
back and the copy went: the city loads the file, so the next edit is in the game the moment it lands. THE GOLDEN PAGE (HEAD vs tree): 3,412/
3,412 names, 211/211 Bohemia APIs with every function's source, 17/17 errors; the one difference the catalogue gaining 'seedstore'.
- tools/bohemia_city_built_patch.py (LIFE+CITY's, the one tool that pastes homebases and lotbuild) taught the tag the same way as round 4's
  riders. It refuses on main at its own loopArrived anchor (0 hits), so it writes nothing either way; routed.
- ECONOMY'S MONEY TABLE listed the city's pasted lotbuild COST as a typed copy (COPY GONE the moment it moved): the source
  (tools/bohemia_economy_two_the_table_copies.py) drops the city for lotbuild and records/target/bb/battery_table.json loses that one entry
  by hand (copies 165 -> 164); T2 green. A SECOND FINDING: re-running tools/bohemia_economy_two_write_the_table.py rewrites the table
  WITHOUT a_hoard, a_fare, the rain raft and boss_act_one's hauls: others hand-edited the output, so the generator and its output are two
  truths. Not run; routed to ECONOMY (fold those edits into the generator, or retire it).
- The gates that read these modules: DISTRICT KIT 24/0, TILESPEC 310/0, GOLF 16/0, DEAD 50/0, DEAD VALLEY 10/0 (its check C counts the
  grey-brown in the page: 18 -> 11, floor 10; it reads the page, not the files it loads, the next mover of a lot kind should teach it
  gates/bohemia_on_the_page.js's way), MATERIALS green, LAMP 19/0, THE MISSING REAL PLACES 16/0, BUILD A LOT 62/0, THE SEED 17/0, HOME
  BASES 166/2 (= main's two, engine only), INLINED FRESH 3/0 (main 2/1).
- Ratchet copies lowered by hand (R2 is red with others' hooks, so --tighten refuses): inlined pairs 139 -> 107, pasted copies 98 -> 90.

ROUND END (rebased on 43472b580, BUILD 12/4zzp; THE GOLDEN PAGE against it: the city the same but 'seedstore', the settlement THE SAME GAME,
the alpha the same but dirFoldRow): THE WHOLE LOOP PLAYS 11/0, COLD BOOT 11/0, ENGINE SYNC holds, INLINED FRESH 3/0, DEMO BUILD 25/0, VOTE TAB
66/0, PAGES PUBLISH 31/0 (786 of 900 MB), THE SITE SERVES --quick 5/0, the battery table T2 green, THE PATCH LAYERS 9/2 (R2 and R5 others',
named: FIGHT 457 > 422 with PLUMBER 14 B's THE_SHEET_SHIPS_ONCE among EYES 4's; R5 91 > 90 is PLUMBER 14 B's new copy, a helper of
slices/bohemia_sheets.js pasted in BOHEMIA_FIGHT.html; R4 107 = its ratchet). THE NEXT THREE CHANGE THE MAP: solo on this tree 38/2, solo
on main 39/1, crowded on main 40/0: C1c is a race in the check (it reads what was painted 600 ms after one render, and the drum's AFTER
picture can still be loading), not a change of mine; routed to BOSSES. TWO FIGHTS AND TEN TOWNS: 13/1 on every run, a different memory leg red each time: main (52bceb697) B1 (772 of 768 MB), this tree before the rebase L4 (towns 1 to 5 +22 MB), this tree rebased U2 (town 1's ground picture 18 MB left on the map after the first town, 2 MB after every other); the legs swing run to run (the first fight's count 216 to 486 MB between runs), routed to the memory owners (PLUMBER 14 and PLUMBER 8).

ROUTED (round 5):
- BESTIARY, WORDS: the 'act one' notes in records/target/bb (above).
- LIFE+CITY: tools/bohemia_city_built_patch.py refuses on main (loopArrived, 0 hits); century_record B3/B4/B5 red on main (the recap card
  is off, so B5 can only be green when it reads the phone or the card comes back); livingmap still waits on its tool.
- ECONOMY: the table's generator is stale against its own output (above).
- BOSSES: THE NEXT THREE C1c's race (above).
- THE COORDINATOR: EYES FOUR's 'dead panel' was reachable; a walk that reads only a tab's first screen misses what sits behind its chips.
Shipped as BUILD 12/4zzp - ONE ACT, THE LOTS IN THEIR FILES; VOTE plumber9-one-act-the-last-words-out-12-4 and
plumber9-the-lots-in-their-files-12-4.

## 13. ROUND 6 (12/5, PLUMBER NINE D carrying the job): 27 MORE MODULES LOAD FROM THEIR FILES, AND NINE READERS OF THE PAGE (EIGHT GATES AND THE MONEY TABLE) BROUGHT BACK TO THE TRUTH

THE WAKE: VAMILY on rule 514(b)'s full sweep, rules 480, 482, 495, 510, 512, 514, 515 read; NINE C's NEXT in order (the READY scan, the
map's terrain set, then the modules with tools and gates, check every page read first). 21 other lanes shipped meanwhile (main went 12/5a to
12/5h around this lane); none touched the city world, so every cut was its own. The method each time: dry-run the module(s), list every
gate that names them, run those gates on a clean worktree of HEAD, cut, THE GOLDEN PAGE HEAD vs tree with a --probe of each moved global's
keys, the same gates on the tree, diff every ok/FAIL line, re-aim only what flipped and only to the truth.

THE SCAN (main 6c83cf271, 2 m 23 s): 58 READY, 29 NOT. NOT: hazard, economy, daycycle, weather, succession, fuse, mandate (the line before is a
paste tool's own note, not the banner: teach the scan or the tool), lattice and quirk (not byte for byte: their owners' call), vista (H: T
below), encounters (a comment closes before it), memory/deeds/asking/known/exchanges and the rest of that element (H: 155 names below, the big
element at the end of the page; it needs splitting where it is called, not here).

THE MOVES, four commits, each THE SAME GAME (3,420/3,420 window names, 212/212 Bohemia APIs with every function's source, 17/17 errors):
1. b4fd76790 (BUILD 12/5a): the terrain set, 16 side by side (strip, utility, campus, speedway, town, ballpark, airfield, arterial, freeway,
   terrain_noise, desert, mountain, water, rail, landmarks, interchange), joined to the resort/casino run. No tool pastes them into the city
   (the district art and new-district patches write the alpha's old CITY_B64). 16 gates before/after: identical but one.
2. e1785b161: housing, century, feedstream, combatfloor (the module keeper's only). 11 gates: identical but two re-aimed.
3. 6e88562a2: towns, coalition, production; with 2 one run of 7 tags after his faction graph (--tidy joined 3 empty elements). 32 gates.
4. 69caf9f12: reach, haggle (a run of 2), claims, company (a run of 2): the four NINE B and C left 'waiting on gates reading the page's
   copy'. 12 gates.
The city world 5,992,453 -> 5,250,145 bytes (-742 KB, -12.4%); R4 (pasted-module pairs) 107 -> 80, lowered by hand each commit (R2 FIGHT
457 > 422 and R5 91 > 90 are others', named by the gate: PLUMBER 13's hooks and PLUMBER 14 B's sheets helper, so --tighten refuses).

THE FIRST PROOF IT PAYS, MEASURED: HOME BASE 8 (f7a071519, BUILD 12/5j) edited engine/bohemia_towns.js an hour after commit 3 moved it.
The city world loads that file, so their change was in the map with no paste tool run and no keeper pass (onPage: towns 'its file',
tagged 1, no banner); before this round the same edit sat outside the city until somebody re-ran tools/bohemia_city_module_resync.py.

A FINDING THAT PROVES A READ WRONG: EIGHT GATES AND THE MONEY TABLE ASKED 'IS IT IN THE PAGE'S BYTES' WHEN THEY MEANT 'DOES THE GAME RUN IT'. Each went (or would
have gone) red on a move with the game the same. Re-aimed, never loosened (a missing module, a second copy or a stale paste still reads red):
- dead_valley check C counted the dead grey-brown #4d4a38 in the page: 18 -> 11 with NINE C's lots, 0 with the terrain moved. NEW
  codeThePageRuns() in gates/bohemia_on_the_page.js (the page and every local file it loads, in load order): 18, floor 10.
- THE FEED TALKS W8 and THE RADIO F5 ('the map carries the feed engine byte for byte', page.indexOf(engine)); ONE MAN IS CHEAP C5 (towns'
  rentOn line for line); ASK FOR MORE 6a, CHECK THE CLAIM S1, COMPANY IN ASKS S1 ('the module ships in the city, verbatim', a header in the
  page): all now onPage() (once, by its file, or pasted and still matching).
- THE ONE RULER's carrier list named METRES_PER_BLOCK and METRES_PER_MINUTE on the city: the pasted copy of engine/bohemia_reach.js, its own
  listed carrier; the city's line keeps the three it declares (GREEN 33/0, no 'no longer declared' note).
- ECONOMY's money table listed the builder's price (COST_AMOUNT) only as the city's pasted copy of production: the source
  (tools/bohemia_economy_two_the_table_copies.py) names engine/bohemia_production.js, the table's one entry re-pointed by hand (its generator
  is stale against its output, routed by NINE C): THE BATTERY IS REAL T2 green, 164 typed copies.

A TOOL THAT WAS BROKEN AND WOULD HAVE BROKEN MORE: tools/bohemia_city_towns_patch.py refused on main ('the towns module has an opening marker
and no closing one'), and had it run it would have cut his faction graph block whole and re-written it without
window.BOHEMIA_FACTION_COLOURS (tools/bohemia_faction_colour.js keeps it in the same markers). Now it refreshes the graph line in place and
nothing else, leaves a tagged module alone, refreshes one pasted between both markers in place, refuses a second copy or a missing one; proved
on scratch copies (as is, tag + paste, missing, a stale graph healed to the page byte for byte). Its dead ANCHOR went with the block it placed.

WHAT FLIPPED ON ITS OWN, re-run on both trees before naming it: FACTION BETWEEN (main once threw at 'rec' null, then 78/4 at M's tainted
canvas, as this tree), THE PLACES GET THEIR USE (the lab's pens U flips demo/alpha: main 29/1, this tree 30/0), TWO FIGHTS AND TEN TOWNS
(this tree 13/1 once on L4, a 304 MB reading after the second fight, then 14/0 beside main's 14/0: the most 543 vs 557 MB), THE BATTERY IS
REAL's C1 (which screen reads it). Numbers inside a line that moved with the valley (a new valley every boot): COMBAT FLOOR's colours,
HOUSING's valley, the feed's sampled posts.

RULE 510 (one act), THE CODE'S SIDE: a scan of the big pages, slices/*.js and engine/*.js for a drawn label naming act two or three or three
generations: 0 (three comments, never drawn: the fight's 'AUTO's next act', BOSSES' 'act two's first' twice). NINE C took the reachable
FOLD panel and the act words out at the root; the act-one notes in records/target/bb stay routed to BESTIARY and WORDS.

RULE 512 (small, light): the page a phone opens is 742 KB smaller; the same bytes now come as 27 files the service worker and the browser
cache keep, and the bytes before NEW GAME are unchanged in total. R5 of the road (the build: dist/ bundles what the pages load) is where one
small download and one module per file meet.

NEW tools/bohemia_plumber9_card.js: this lane's VOTE card, one way every round (a spec JSON in, a WebP out).

ROUND END (69caf9f12, BUILD 12/5m c5cdec345, on main 8e505e719): THE WHOLE LOOP PLAYS 11/0, COLD BOOT 11/0, INLINED FRESH 3/0, THE SITE SERVES --quick 5/0, PAGES
PUBLISH 31/0 (804 of 900 MB: main grew 18 MB this round from others' pictures), DEMO BUILD 25/0, VOTE TAB 66/0, THE PATCH LAYERS 9/2 (R2, R5
others', named), BANNER 12/2 and ENGINE CENSUS 9/1 (the same as a clean main worktree: five hidden banners, three orphans).

ROUTED (round 6):
- LIFE+CITY / WORLD: the scan's seven NOTs behind a paste tool's note (hazard, economy and the payday tool's five: daycycle, weather,
  succession, fuse, mandate): teach tools/bohemia_city_hazard_patch.py and tools/bohemia_city_payday_patch.py the tag (round 4's pattern) and
  they move.
- ECONOMY: the money table's builder price now points at engine/bohemia_production.js; fold it into the generator with the rest.
- The owners of the reds named above (ASK FOR MORE, HAGGLE LIKE BB, INSIDE A DAY, WHO YOU WERE, FACTION TOWNS, HOUSING, CENTURY RECORD/
  STAYED, FEED STREAM, COMBAT FLOOR, FUTURE LEDGERS): each the same on main; most read the day card, which is off.
