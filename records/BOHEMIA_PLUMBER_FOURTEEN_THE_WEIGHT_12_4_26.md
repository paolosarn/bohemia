# PLUMBER FOURTEEN: THE WEIGHT (12/4/26)

VAMILY rule 512, SMALL, LIGHT, ANYWHERE. Paolo 12/4: "doesn't need to be large bro and like that help helps people
like with cheap ass like laptop, laptops or whatever like still playing stuff." Rule 512(c): measured budgets, owned
by PLUMBER, and a gate refuses any build that grows past one. PLUMBER THIRTEEN owns the memory a session uses; this
lane did not touch it.

## 1. THE BUDGETS, IN PLAIN NUMBERS (every lane reads these)

The numbers live in `records/BOHEMIA_THE_WEIGHT.json`. The gate is `gates/the_weight_gate.js` (THE WEIGHT in the
suite, no browser, about 20 s). MB means 1,048,576 bytes everywhere below.

| what | what it counts | warning | RED LINE (the gate refuses) | breaks at | today |
|---|---|---|---|---|---|
| THE SITE | every file GitHub Pages must hold (the publish list, before the deploy's PNG squeeze) | 840 MB | **870 MB** | 900 MB (PAGES PUBLISH; GitHub refuses past 1 GB) | **785.8 MB** (858.0 before round three, 3c) |
| THE DOOR | every byte a stranger's phone pulls before NEW GAME lights, on the demo, at the wire, the code as the deploy builds it | | **9.6 MB today (a ratchet), then 9 MB** | 10 MB is rule 512's budget | **9.1 MB** |
| THE MEMORY | a whole session (PLUMBER THIRTEEN's, not held here) | | | about 400 MB, a cheap 4 GB laptop's tab | 763 of 768 on an iPhone, 12/2 |

How to read the lines:
- The SITE's red line sits 30 MB under the place deploys start failing, so a lane sees red with room still left.
- The DOOR is under rule 512's 10 MB now (9.1) but over its 9 MB line, so its red line is a RATCHET: the worst of the three readings plus 0.2 (9.6 MB), because the browser check swings about 0.4 MB with what lands before NEW GAME.
  It only comes DOWN. When the door is under 9 MB, the line is 9 MB, a megabyte under the budget.
- A budget is lowered when weight comes off, never raised to fit a build (the gate's B1 refuses a line set past
  rule 512's numbers, or a ratchet more than 0.3 MB over its worst reading).

What a lane does when THE WEIGHT is red:
- THE SITE: `node tools/bohemia_publish_list.js` prints the biggest folders; `--why <path>` says which page publishes
  a file. Make room: a picture no page loads (a DEAD_KINDS line in tools/bohemia_publish_list.js with the code that
  proves it, and its tell), a stand-in your lane replaced, a sidecar no loader reads.
- THE DOOR: the gate prints the biggest files before NEW GAME. Load yours after the door: `window.top.__afterDoor()`
  is a promise that keeps when NEW GAME lights (or at once where there is no door, or after 90 s). Then PLUMBER
  re-measures: `node tools/bohemia_the_weight.js --measure` (the demo opened fresh three times, 4x CPU, ~3 min).

## 2. THE SITE: 900.7 -> 858.0 MB (42.7 MB, 88 files)

MEASURED FIRST (main 2c71c194b then 2e6cb4fba, tools/bohemia_publish_list.js): 900.7 MB in 13,801 files, over the
900 cap (PAGES PUBLISH red on main; the deploy of 5092185be read 904.1 MB). By kind: 522.7 MB WebP, 182.2 PNG, 74.5
mp3, 38.9 js, 38.0 html, 21.9 json.

THE CUT: THE FUTURES BOARDS. Every fight block was drawn twice more for acts two and three: grown back
(`block_<kind>_<n>_reclaimed.webp`) and fallen (`_raided`), 88 files under slices/fight_ground/ and 4 under
kit_street/onboard/, 42.8 MB. They shipped because fight_ground.json lists them (`futures`) and the city page takes the
folder whole. No published page or script reads them: 0 code files name `futures`, `_raided` or `_reclaimed`; the
fight draws `G.blocks[n].src` and the street board's srcs; the map builds `'block_' + k + '_' + v + '.webp'`. Only
the offline cooks read the key. And rule 510 (12/4): ONE ACT, the art made once. They stay on the disk; a DEAD_KINDS
line with its tell makes PAGES PUBLISH red the day a page starts naming them. PAGES PUBLISH 30/0 after.

WHAT WAS MEASURED AND NOT CUT, so nobody measures it again:
- Lossless re-encoding: the lossless WebP sprite sheets are already at the encoder's best (25 sampled, 0% saved);
  the PNGs 3% with PIL (the deploy already squeezes them with oxipng, 20.2 MB saved on the last run, never the repo).
- The songs are 96 kbps already. Duplicate files: 4 pairs, 0.2 MB.
- The old judge tabs (ART 53.5 MB, LIFE 12.1, LOOK 10.8, TILEFORMS 8.3) are live links on his tab bar. Their 110
  screenshots as WebP q90: 70.7 -> 41.5 MB (29 MB); not done: it means renaming files a generator and gates read.
- The VOTE cards waiting for him (245 cards, 67 MB) are his.
- Every folder the code builds names in (the faces at both sizes, the idles, the holds, the street zoom levels, the
  wound faces, the melee sheets) is read by live code.

THE NEXT LEVER FOR THE SITE (71 MB, the biggest left): THE FIGHT'S SHEETS SHIP TWICE. Each man's look sheet ships
whole (slices/fight_rig, 72.1 MB, all 263 with a fresh atlas) AND packed (slices/fight_rig/packed, 70.7 MB). The fight
draws the atlas (RUN 10/25, the memory fix) and asks the whole sheet only for its size (a HEAD). But nine other screens
draw a cell straight from the whole sheet: the town screen's leader and hires (BOHEMIA_SETTLEMENT_SCREEN.html), the
scavenge screen, the arena town (enemies), the fight opener's faces, the map's beasts (bohemia_job_kinds.js), the
camp's carts and dog, the map's caravans, the aftermath. Root fix: one shared reader of the atlas (the fight's
PackedSheet and its drawImage wrapper, moved to one file) used by all nine, a 404 on the HEAD read as "the atlas is
fresh" (the map's people already work that way, CHARACTER 3 11/27), and a DEAD_KINDS line for a whole sheet with a
fresh atlas. Touches nine lanes' screens and the phone's canvas memory (PLUMBER THIRTEEN's), so it is a round of its
own with a picture of every screen before and after.

## 3. THE DOOR: THE COUNT WAS WRONG, BOTH WAYS

Rule 512 quoted 11.1 MB (12/2); this round's first reading with the old tool said 12.0 MB. Neither was the wire.
The demo's service worker (slices/sw.js, registered on the first open) fetches files itself and hands them to the
page, and the page's own network events then get the count wrong two ways:
- some read the UNZIPPED size: BOHEMIA_CITY_WORLD.html read 6,615,057 bytes, encoded and decoded the same, while the
  server sent it gzipped (2.3 MB). Probe: the response said `fromServiceWorker: true`, `Content-Encoding: gzip`.
- some read 0 BYTES: the city tiles (1.1 MB on the wire), the whole fight page, the whole town screen and about 150
  more files the worker answered were invisible.

FIXED IN THE ONE DRIVER (tools/bohemia_drive_the_demo.js, `sw` on every netlog entry, and `from`, the initiator's file
and line) and the reader (tools/bohemia_first_load.js): a response the worker answered counts its file's own wire size
(text gzipped as Pages sends it) ONCE per address, because the worker's second fetch of a file comes from the
browser's cache. The honest door on 2e6cb4fba: **12.7 MB in 438 files** (one reading).

WHO ASKED (the biggest, with the initiator the driver now records):
2304 KB the city page (the demo) | 1295 the demo page | 1143 BOHEMIA_CITY_TILES_01.js (city page, a script tag) |
962 the cast's atlas, 473 the people's atlas, 235 RIG_YOU (the map's people) | 536 wear.webp, 224 wear_face (his
company's armour on the map) | **458 BOHEMIA_FIGHT.html (bohemia_job_danger.js, read whole for the job stars' numbers)**
| 444 TILEFORMS.js, 265 PROPS.js (city page script tags) | **378 punch.mp3 (the fight's punches, 6 s after the
title music)** | **255 BOHEMIA_SETTLEMENT_SCREEN.html (bohemia_phone_board.js, read whole for the phone board's
offers)** | 179 + 74 + 73 + 55 + 30 + 29 the UI's materials | 150 the map's caravan truck.

THE CUT: __AFTER_THE_DOOR__. One promise on the door's page (`window.__afterDoor`, next to `__LOAD_READY` in the
alpha), kept when NEW GAME lights, at once where there is no door (a frame opened alone, a gate), and after 90 s at
the latest. The three loads nothing at the door uses now ask it first: the fight page for the stars, the town screen
for the offers, the punches (a fight coming up still loads them at once). Demo re-cut. After: **11.0 MB in 300 files**
(three readings 10.93, 10.99, 11.29; NEW GAME 21 s at 4x, the title 1.5 s, as before). The game plays the same: the
stars and the offers land a moment after NEW GAME instead of before it.

THE NEXT CUTS FOR THE DOOR (measured, named; the first is DONE in round two, section 3b):
- COMMENTS RIDE TO THE PHONE (DONE, 3b): the city page's zipped 2.25 MB is about 1.14 MB without its comments, the demo's 1.26
  about 0.76: **about 1.6 MB of the door is comments** (and the alpha the same). A deploy-time strip is the lever, but
  two scripts read other pages' text at run time (bohemia_job_danger.js reads the fight page's `<script id="fight-data">`
  and `function oddsRunValue`; bohemia_phone_board.js reads the town screen's `var OFFERS = [...\n];`), so a strip must
  keep every other byte and line break, and must be played on the stripped site (THE SITE SERVES WHAT THE GAME LOADS,
  THE LOOP PLAYS ON THE PUBLISHED SITE) before it ships. PLUMBER's next round.
- THE OLD 2-D STREET BANKS: BOHEMIA_CITY_TILES_01.js, TILEFORMS.js, PROPS.js and FLOORS.js, **1.9 MB of the door**,
  blocking script tags in the city page's head, decoded into pictures on the boot thread (SA_TILES, SIG_TILES,
  TF_POOL_B64...). RUN's FINAL_ONLY (10/25) says the demo draws nothing old; whether the map's closest zoom still draws
  any of them is RUN's to say. RUN's file, named for RUN.
- His company's armour (760 KB) stays in the door on purpose: the map draws it the moment NEW GAME opens.

## 3b. ROUND TWO: THE COMMENTS STAY HOME (the door 11.0 -> 9.1 MB, under rule 512's 10)

MEASURED: the code's comments are the studio's memory, and every one of them rode to the phone. The city page 2.25 MB zipped is about
1.14 without them, the demo 1.26 about 0.76; site-wide, 437 code files carry 10.1 MB of comments.

BUILT: tools/bohemia_strip_comments.js, a new step in .github/workflows/pages.yml after the copy and before the PNG squeeze: the SITE
folder's code loses its JavaScript comments (.js files and the <script> blocks of .html pages), never the repo's. Found by TypeScript's
own parser (TypeScript 6.0.2, pinned; never a regex). EVERY LINE BREAK STAYS. THE SAFETY: a file, or a page's script block, changes only
if, parsed again, its syntax tree is the same node for node (every name, literal and operator) and its parse errors the same; otherwise
it ships as copied. Kept: '/*!' (licences), '//#' and '//@' (source maps). HTML comments, CSS and JSON untouched. It never fails a deploy.
Measured on all 437 published code files: 10.1 MB off, 0 kept back, 11 s.

THE FOUR PLACES THAT READ ANOTHER PAGE'S TEXT AT RUN TIME, tested on the stripped copies (all ten checks green): the job stars find the
fight page's fight-data and fight-rules blocks and oddsRunValue, and each is the same code; the phone board reads the same OFFERS and
TIER_OFFERS; the build watcher reads the same stamp in the alpha and the demo; the fight's preload finds the same files in loadAll.

THE DRIVER PLAYS WHAT THE DEPLOY BUILDS: opts.stripped (or BOHEMIA_SERVE_STRIPPED=1) serves a code file stripped, from a disk cache;
BOHEMIA_SERVE_OVERLAY=<folder> serves a built folder over the repo. THE SITE SERVES WHAT THE GAME LOADS (the gate that plays the
published site) now serves the code stripped; FIRST LOAD and THE WEIGHT --measure read the stripped site; THE WEIGHT counts a code file
at its stripped, zipped size.

AFTER: the door **9.08 MB** (8.97, 9.08, 9.44), before the title 1.7 -> 1.2 MB, NEW GAME 19 to 20 s at 4x (the first reading 30 s:
the test server stripping the big pages on first ask; the live site serves files already stripped). The city page on the wire 2.3 ->
1.3 MB, the demo 1.3 -> 0.85. The site as deployed is about 30 MB under the list (the PNG squeeze 20, the comments 10); the gate holds
the list, the bigger number, on purpose.

THE NEXT CUT FOR THE DOOR: RUN's old 2-D street banks (1.9 MB, section 3), which would put it near 7.2 MB; then the ratchet comes to 9.

## 3c. ROUND THREE (PLUMBER 14 B): THE SHEET SHIPS ONCE (the site 857.4 -> 785.8 MB)

MEASURED FIRST (main 52bceb697): THE WEIGHT 7/0 with THE SITE at 857.4 MB, 12.6 MB under its 870 line and past its 840 warning, with
COOK EIGHT's 112 town pictures just in and the lanes still drawing. The biggest lever on the list (section 2): every look and gun sheet
of the fight shipped TWICE, whole (slices/fight_rig/<name>.webp, 72.3 MB) and as its atlas (slices/fight_rig/packed/, 70.7 MB: the same
pixels cut to the box they fill, RUN 10/25, two clear pixels between cells). 264 sheets, all 264 atlases fresh.

WHO READ A WHOLE SHEET (every published code file that names fight_rig, comments read): the fight (its own PackedSheet reader since
10/25; the whole sheet only for its size, one HEAD) and NINE places that drew a whole sheet: the town's leader and its hires
(BOHEMIA_SETTLEMENT_SCREEN.html), the scavenge's men (BOHEMIA_SCAVENGE.html), the pit's foes (bohemia_arena_town.js), the camp's dog
(bohemia_camp_look.js, the fall frame when the dog at rest is missing), the map's beasts and their kills (bohemia_job_kinds.js,
bohemia_carcass.js). Already on atlases: the map's robot (CITY_WORLD), the aftermath (its own reader). Not packed, still whole: the
face strips, the staff carts, the map's caravans (no atlas is cut for them).

BUILT:
- ONE READER: slices/bohemia_sheets.js (BohemiaSheets: ask/load/draw/region/release). Its PackedSheet has the fight's shape (either side
  draws the other's). draw() reads cells through the table; ONE CELL SCALED is drawn from that cell's own box (kept, 12 a sheet), the same
  source rectangle the whole sheet was drawn with, so the browser's own sums are the sheet's (piece by piece from the atlas left 1,129
  edge pixels different scaled with smoothing off; from the box, 0). region() hands a pixel reader (the armour's anchor) the cell's box.
- THE NINE PLACES read it: the leader and the hires (handles; the night copy is made over the atlas, a sixth of the pixels, the same sums
  a pixel; let go when the town is put away, PLUMBER 13's rule), the scavenge's cut, the pit's cut, the dog, the map's beasts, the kills.
- THE PUBLISH LIST (tools/bohemia_publish_list.js): fightFresh() (the index's bytes = the sheet's, the table says the same, the atlas is
  there) and a DEAD_KINDS line for slices/fight_rig: a fresh sheet does not ship whole; a sheet re-rendered and not re-cut ships whole and
  is drawn whole. Its TELL: a picture's address set to a built fight_rig/ name outside the reader (the atlas, the carts' and caravans'
  loaders excepted); PAGES PUBLISH plants it (caught) and plants three right ones (passed): 31/0.
- THE SITE ASKS NOTHING: the deploy's copy of the atlas index carries site.whole, the sheets that ship whole (siteCopy, written by
  --copy; today none). On the site both readers use it and ask no size (the fight asked one HEAD a sheet, about 30 a fight; with the
  whole sheets gone those would have been 404s on every phone, the thing CHARACTER 7 took off the map 12/2). From the repo the size is
  asked as before, and a server with no whole sheet (a 404) means the atlas. The driver (opts.stripped / BOHEMIA_SERVE_STRIPPED=1) and
  THE SITE SERVES WHAT THE GAME LOADS serve the stamped index as the deploy writes it.
- A HIRE'S STILL IS NOT ASKED AGAIN (found by the probe below): a drawn card re-asked its sheet every other frame once the hall let the
  sheet go, 3,226 loads in a minute with the idles held off (each a decode); now 27. And a body in before its gun was drawn once without
  the gun and never again (one card of fifteen, the order on the line): the still's key now says whether the gun is on it.

PROVED, THE SAME PIXELS (the repo, whole sheets there, and the site, only the list, its stamped index):
- 150 sheets (every third look and its gun), 1,200 cells each way, 230 million pixels: a cell 1:1 0 different; scaled with smoothing off
  0; the armour reader's box 0; the night copy 0. Scaled WITH smoothing (no screen here draws a fight sheet that way) 21,013 edge pixels:
  the whole sheet borrowing its neighbour cell's edge, which the atlas has not got. On the site: 0 size asks, 0 whole sheets asked.
- THE REAL TOWN SCREEN (three halls, the idles held off so every card takes the fight sheet): the old way (window.__SHEETS_WHOLE_ONLY)
  against the site: 15 of 15 hire cards the same, 0 bytes apart; 27 loads each way; on the site 20 atlases asked, 0 whole sheets, 0
  size asks, nothing off the list.
- THE SITE SERVES WHAT THE GAME LOADS --loop 3/0 (THE WHOLE LOOP PLAYS 11/0: a fight, its end, a town, a save, a reload; 1,202 files,
  none off the list) and --quick 5/0 (the 18 tabs, 229 VOTE cards, all 100 pages alone: none off the list).

MEMORY (PLUMBER FIFTEEN's, not held here): each of the nine places now decodes a sheet's atlas, not the sheet: 5,228 MB of the 264 sheets
decoded against 1,088 MB of their atlases (the packer's own totals), about a fifth.

THE DOOR RE-READ after the ship (dd2497688, tools/bohemia_the_weight.js --measure): 9.14, 9.15, 10.91 MB, median 9.15 (was 9.08), NEW
GAME 21.4 s at 4x; THE WEIGHT 7/0 (D1 9.1 under the 9.6 ratchet). The 10.91 open lit NEW GAME at 31 s and 1.8 MB more landed before it:
some loads run on a clock rather than on window.__afterDoor; the next door lever with RUN's street banks.

NEXT FOR THE SITE: the face strips (faces*.webp, 0.5 MB) and the carts (0.7 MB) are not packed; small. The biggest whole folders now:
rig_idles 77.8, slices/vote 73.2, fight_ground 72.3, fight_rig 75.4 (the atlases), character 41.5, rig_hold 40.4 (section 2's table).

## 4. THE GATE

`gates/the_weight_gate.js` (THE WEIGHT, in the suite beside PAGES PUBLISH; no browser):
B1 the budgets are rule 512's or lower; S1 THE SITE under its red line (a warning past 840); D0 the door's reading
exists and is under 21 days old; D1 THE DOOR, each file of the reading re-read from the disk at its wire size now,
under its line; D2 the reading still describes the demo (under 1 MB of it gone from the disk); P1 PLANTED: a door with
a 20 MB picture is red, a 0.2 MB door green, a site one MB over the line red, one under green. First run: 7/0.
FIRST LOAD (the browser, the slow one) now reads the same line from the same file: one number in one place.

## 5. PROOF LINE

Gates on this tree: THE WEIGHT 7/0 (new, P1 planted red); PAGES PUBLISH 30/0; THE SITE SERVES WHAT THE GAME LOADS --quick 5/0
(every tab pressed on a server that answers only the slimmer list: nothing asked for is missing); DEMO BUILD 25/0 (re-cut); DEMO CURRENT
16/0; THE BOARDS ALWAYS HAVE WORK 24/0 (the job board, with the stars and offers now after the door); FIRST LOAD 7/1: R1 11.3 MB under
its 11.5 ceiling, D1 nothing twice, T1 the title 1.7 s; T2 (NEW GAME in 8 s, read 30.5) red on purpose since 10/9, the processor, RUN's.
Red on main and not this lane's, the same with and without this diff: A JOB PAYS FOR THE TIME AND THE RISK (the pay table byte for byte,
ECONOMY's); THE PATCH LAYERS R2 (BOHEMIA_FIGHT.html hook lines 456 > 422, PLUMBER 9's 185fc979b). Tools: tools/bohemia_the_weight.js
(budgets, `--measure`), tools/bohemia_the_weight_card.py (the VOTE picture). Records: records/BOHEMIA_THE_WEIGHT.json.

ROUND TWO (BUILD 12/4zzj THE DOOR UNDER TEN), PLAYED ON THE STRIPPED CODE (the driver serving code as the deploy builds it):
THE SITE SERVES WHAT THE GAME LOADS --loop 3/0 (THE WHOLE LOOP PLAYS 11/0: start, map, town, travel, an event, a fight, its end, a
save, a reload, and step 11 'nothing threw on any page'), --quick 5/0 (the alpha's 18 tabs, every VOTE card, every one of the 100
published pages opened alone); THE BOARDS ALWAYS HAVE WORK 24/0; FIRST LOAD R1 9.4 MB under 9.6, D1 nothing twice, T1 the title
1.3 s (T2 red on purpose, RUN's); the ten run-time reader checks green; THE WEIGHT 7/0. TWO FIGHTS AND TEN TOWNS: no crash; its L1
(documents climb over five towns, 17 -> 21) was red the SAME on main before this lane's first commit (6c38614f4, a worktree) and
without the strip: PLUMBER THIRTEEN's, whose 12/4zzd landed during this round. On the rebased tree (with 12/4zzd), on the
stripped code: TWO FIGHTS AND TEN TOWNS 14/0. PAGES PUBLISH 30/0, DEMO BUILD 25/0, DEMO CURRENT 16/0, THE WEIGHT 7/0 (the site 856.8 MB).

[bb Battle Brothers is a 1.5 GB install that nobody downloads twice; ours is a link, so every megabyte before NEW
GAME is a stranger on a cheap phone waiting, and a site past 1 GB is a link that stops updating]
[analog horror: the valley comes up first and the rest arrives while you are already in it, the way a dead station
fills in one channel at a time]

ROUND THREE (PLUMBER 14 B, BUILD 12/4zzn THE SHEET SHIPS ONCE): PAGES PUBLISH 31/0 (the new tell planted: caught, and three right ones
passed); THE WEIGHT 7/0 (the site 785.8 MB, 84 MB under its line); THE SHEETS ARE PACKED 4/0 (264 fresh); THE SITE SERVES WHAT THE GAME
LOADS --loop 3/0 and --quick 5/0; THE HIRE SHOWS THE WHOLE MAN 10/0; THE DOG BY THE FIRE 11/0; EVERY JOB KIND 36/1 (H2 the packs drawn as
the fight's own beasts: ok; F5 'PAID nothing' named in the handoff with main's own reading); THE ARENA 32/5 and SCAVENGE IS THE RHYTHM 41/1
the same on untouched main (the arena's E2 D1 F3 F4 F5; scavenge a timing leg that moves between runs: B5 here, P5 on main); DEMO BUILD
re-cut. Probes: /tmp scratchpad probe_same_pixels.js, probe_town_same.js (their numbers above). Card: tools/bohemia_the_sheet_ships_once_card.py.
