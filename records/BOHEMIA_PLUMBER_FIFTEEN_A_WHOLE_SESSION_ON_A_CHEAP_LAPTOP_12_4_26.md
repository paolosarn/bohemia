# PLUMBER 15, 12/4/26: A WHOLE SESSION ON A CHEAP LAPTOP, AND NOTHING STAYS BEHIND (BUILD 12/4zzt)

VAMILY rule 512(c) (Paolo 12/4: 'I like being able to quickly play test it and I love that like the lower quality like the more
accessible... helps people like with cheap ass like laptop, laptops or whatever like still playing stuff'): the memory a whole session
uses about half of 12/2's 763 MB, a cheap 4 GB laptop's browser tab, about 400 MB, measured on his path, cut at the root, held by a
gate. PLUMBER 13's NEXT (b) (toward 400 MB) and (c) (the pages kept after a fight). Ask row 866 (EYES 4,
records/BOHEMIA_EYES_FOUR_THE_WHOLE_GAME_12_04_26.md s5 and s7: the hall's hire figures remake their sheets, the hall freezes 0.67 to
0.77 s). Rules 495 (each fix where its cause lives; one reader, one place), 480(c), 482(c), 461(c) as amended.

## 1. The count comes back to the truth: a picture is unpacked when it is drawn, not when it loads

tools/bohemia_iphone_count.js counted every loaded picture at its unpacked size (once per address since PLUMBER 13). A browser keeps
a loaded picture as its FILE and unpacks it the first time something draws it into a canvas or paints it on the page. MEASURED in this
box's Chromium (scratch probe): 24 town pictures (222 MB unpacked) loaded and never drawn grew the page by 14 MB; drawn once into a
4 x 4 canvas, by 238 MB. WebKit is the same (an image's frames are decoded on its first draw). NOW the count's REG marks the source of
every drawImage, createPattern and createImageBitmap; `im` counts an address once any element of it was drawn or is on the page with a
box; `imAll` is PLUMBER 13's count (every address unpacked), `imLoaded` the addresses never drawn; his_path prints both (pk.all13).
T.__RN counts every canvas, picture and bitmap MADE, by page and function. WHO lists a maker's bitmaps by file (bmSrc).
tools/bohemia_his_path.js gains: H (a town whose hall he opens with a real tap, tapped again up to three times), --world (a seeded new
game, EYES' seed), --bench (the lit valley a gate walks), --who-at, pk.ovl (the map's bitmaps alive while the fight's page holds 20
MB), onStep(kind, k, M, d). NEW tools/bohemia_who_holds_a_page.js (section 3, item 5).

## 2. His session, measured the phone's way (the demo upright, the way into each fight slowed 4x, NOTHING collected)

`node tools/bohemia_his_path.js --plan ffHTHTHffTHTHT --rounds 1 --throttle 4 --no-collect --bench` (the whole valley lit: a late
game's map, every people sheet the valley has; what a gate walks), main d15df7643 in a worktree with these tools, and this build:

| step | f | f | H | T | H | T | H | f | f | T | H | T | H | T |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| at its most, main | 597 | 635 | 468 | 354 | 439 | 453 | 484 | 685 | 715 | 456 | 466 | 476 | 521 | 497 |
| at its most, now | 395 | 434 | 453 | 399 | 402 | 444 | 540 | 462 | 480 | 384 | 428 | 358 | 576 | 505 |
| the way in's overlap, main | 256 | 273 | | | | | | 289 | 306 | | | | | |
| the way in's overlap, now | 0 | 0 | | | | | | 0 | 0 | | | | | |

THE SESSION'S MOST 715 -> 576 MB. THE FIGHTS 597 to 715 -> 395 to 480: on main the map's people and idle sheets (256 to 306 MB) were
alive beside the fight's own on every way in. The halls and towns are the town's own people (its idle sheets, 25 to 56 of them, 92 to
176 MB at a hall, which people the town has that day) and swing about 80 MB walk to walk on both builds. Six walks of this build read
507 to 588 at the most.

A NEW GAME (the dark on, `--world K7QM9X`, main 52bceb697 before the rebase): 748 -> 477 MB at the most; on main the map climbed 308
-> 655 behind every hall (the old hall's whole sheets left unpacked); now flat at 304 to 356.

THE WALL BETWEEN HERE AND 400: in the lit valley the map itself carries 287 to 303 MB of people sheets whenever it is up (idle sheets
2048 x 1508, 148 to 164 MB in 16 to 18; packed people 139 MB in 19), so the map at rest is 404 to 497 MB before any screen opens over
it. Every number above sits on that floor.

## 3. The fixes, each where its cause lived

1. **THE MAP LETS GO AS THE FIGHT IS BUILT** (slices/BOHEMIA_ALPHA_0_9.html nfMapLetsGoAtTheBuild, called from nfBuild; the demo
   re-cut). One road fight's timeline (the count every 250 ms): a fight's most was ON THE WAY IN, 493 to 554 MB, every time: the fight's
   page unpacks its sheets (its bitmaps 0 -> 168 MB) while the zoom down holds its last picture and turns, and the map let its own go
   only once the zoom had LANDED (PLUMBER 8's setter, 300 ms after 'off'). The zoom down never reads the live map after its stop
   picture (slices/bohemia_motion.js stopPic: 'C covers the glass at the stop; the fight's page is built under it'), and the fight's
   page unpacks nothing before it is built (a warm page only reads its files, fightGo). NOW the map lets go the moment the fight is built
   under a dive that covers the glass; with nothing covering it the landing lets go as before; nfHome asks again as before. The same
   timeline: 424 MB at most (was 554). Plant `window.__MAP_LETS_GO_AT_LANDING`.
2. **THE HALL'S CARDS AND THE SHUT SHOPS ARE FREED** (slices/BOHEMIA_SETTLEMENT_SCREEN.html hireTick and townLetGo). A man's card canvas
   (288 x 360 at the phone's pixels) is made for that card and never laid again; dropped, it was left for a collector: 15 to 24 of them
   (6 to 9.5 MB) alive on the map and under the next fight. The shut shops' pictures (SHUT_PIC, a cache by size and light) grew town by
   town (13, 4.8 MB) and were never emptied. Now each card is emptied as it is dropped, and townLetGo empties the cards and the shut
   pictures (drawn again when a shut shop shows). Under PLUMBER 13's plant (`__TOWN_LETS_GO_UNFREED`).
3. **A TILE THE BUDGET LETS GO IS FREED** (slices/BOHEMIA_CITY_WORLD.html vbTileFree). The painter's tile cache holds 28 MB by its own
   budget, yet 14 to 21 tiles (43.6 to 45.8 MB) were alive late in a session, the ones it let go waiting on a collector. Now a tile let
   go (the budget, and the cache's two clears) is emptied; the second clear (the painting again, in his colour) also sets the cache's
   byte count back to 0, which it never did. Plant `window.__TILES_FORGOTTEN`.
4. **THE DOOR'S FEED LETS GO WHEN THE DOOR IS GONE** (slices/bohemia_ui_crashbox.js feedLetGo, UI's file, beside the loop that already
   stops painting it). The door's camera feed (crashbox/feed_*_tall.webp, 432 x 9216, 15.2 MB unpacked) stayed unpacked the whole
   session after BEGIN. Now its pictures let go and its glass is emptied the moment the door is not up; asked anew if it comes back.
   Plant `window.__FEED_KEPT`.
5. **A FINISHED FIGHT LEAVES NO PAGE BEHIND** (PLUMBER 13's NEXT (c): 'two fight pages and two spoils pages stay alive after any
   fight'). Found because TWO FIGHTS AND TEN TOWNS read L1 7 -> 8 pages here where main read 8 -> 8. A heap snapshot after four fights
   and five towns (NOW tools/bohemia_who_holds_a_page.js: every page's own tag, the shortest path to it from a root, the browser's own
   weak pairs left out): main kept 3 fight pages and 2 spoils pages; five holders, each a page's object left in another page's keeping
   (PLUMBER 11's rule), each fixed where it lives:
   - the outcome's carcass list (the alpha, WORLD 11's): made with the fight array's own filter, slice and map, which are the FIGHT
     page's functions, so the list was an array of that page, kept in G.lastEncounter and NF.over: nfShellList builds it in the shell
     (plant `window.__SHELL_LIST_OFF`);
   - the watcher's list of pages (slices/bohemia_ui_nothing_pops.js, UI's): a gone page was dropped only when the NEXT page armed: every
     pass (four a second) now lets a gone page go and stops its watcher (plant `window.__POPS_KEEP_GONE`);
   - the materials kept once a session (slices/bohemia_ui_materials.js, UI's): the value was an object of the page that made it first,
     kept on the top page all session: kept as a copy read through the top's own JSON (plant `window.__BM_KEEP_FOREIGN`);
   - the wear masks (engine/bohemia_wear.js, CHARACTER's, PLUMBER 8's cache): the cache and every mask were objects of the page that made
     them: now the top's own Object and Uint32Array, a mask copied once (plant `root.__WEAR_MASKS_FOREIGN`);
   - the phone's fight buttons (slices/bohemia_phone.js, UI's): each click held the fight page's controller and actions (and the paint's
     scope) until the next fight painted the phone: a button carries its number only (fightPressFor) and the press asks the fight that
     is up (THE FOURTEEN EYES FOUND F527: every press reaches its own ability, green).
   AFTER: the same snapshot finds NO fight or spoils page alive; the heap after the fourth fight 126 MB (main 137).
6. **THE FIRST TOWN LEAVES NOTHING BEHIND** (BOHEMIA_SETTLEMENT_SCREEN.html; TWO FIGHTS AND TEN TOWNS U1 and U2 at the first town
   after two fights on a slowed phone, 4 MB of sheets and 18 to 36 MB of pictures, red four runs in five; a probe listed them):
   - a hidden town is watched on a TIMER (townHiddenWatch, townHiddenTimer, townHiddenArm): a hidden frame paints nothing, so the frame
     the old hidden watch asked for never came; now a timer started at LEAVE (BohemiaSettlement.letGo, the map's loopClose) and by an
     open that lands while the town is already hidden (he left before the page was ready) looks four a second for five seconds, then
     one a second, and lets go whatever landed; it stops the moment the town shows (the town is shown before it is told to open,
     loopOpenTown, so it never meets a town that is opening). Plant `window.__TOWN_WATCHED_ON_FRAMES`;
   - what it looks at (townHolds) now asks the idle module and the walkers' bodies whether they hold anything (NEW
     BohemiaIdles.holds(), BohemiaRigBodies.holds(), engine/: ANIMATION's and CHARACTER's modules, one line each);
   - a picture pickVariant replaces is let go (the town opened on its tier's picture, settlement_ground_packs/town_N day and night,
     17 MB, before its own composition was in, then took its own: the tier's pair stayed unpacked behind it), unless the town still
     keeps it for the turn (TOWN_IMS) or a turn's glide still lays it;
   - his lead sheet's handle is let go when his look changes (leadItem set it to nothing without a release: a handle on its way landed
     and stayed, PLUMBER 14 B's reader's atlas, 3.7 MB).
   The probe after: the first and second towns leave 0 sheets and 0 pictures.

THE HALL (ask row 866 (b)): this round built a one-cell cut for a hall man's still (his one cell cut from the file's bytes off the
thread: the same pixels; the hall's first opening's longest task 841 to 1,644 -> 111 to 350 ms, whole sheets made 91 to 244 -> 0). In
the same hour PLUMBER 14 B's BUILD 12/4zzn THE SHEET SHIPS ONCE moved every screen that draws a fight sheet, the hall's men among them,
onto one reader (slices/bohemia_sheets.js: the sheet's atlas, unpacked off the thread; a drawn still no longer asks again), and on the
site the whole sheets no longer ship, so the one-cell cut would have asked files the site does not have. One reader, one place (rule
495(b)): the cut was dropped at the rebase and the hall reads through theirs. MEASURED on the merged build (the same probe, 4x, a CDP
long-task list): the hall's first opening 200 to 492 ms (the first hall of a session carries first-time costs), again 72 to 176; one
fight picture alive in the town (was 75 to 330). A WHOLE SESSION FITS A CHEAP LAPTOP H1 to H3 hold it on their reader. (a) of the row
was answered by PLUMBER 13's L1 (pages alive, not documents).

## 4. The gate: A WHOLE SESSION FITS A CHEAP LAPTOP (gates/a_whole_session_fits_a_cheap_laptop_gate.js, solo, ~13 min)

His session (4 fights, 10 town visits, 5 halls opened with a real tap), the way in slowed 4x, nothing collected, the lit valley (a
gate's default): W1 walked with every hall's men drawn; C1 no crash, no reload; S1 THE SESSION'S MOST at most the ratchet
(gates/BOHEMIA_SESSION_BUDGET.json most_mb 620, only down, over six walks' 507 to 588; main 715; the 400 target printed with its gap);
S2 THE MAP AT REST at most rest_mb 510 (468 to 495; main 497 to 657); S3 THE WAY IN HOLDS ONE SET OF SHEETS (the map's bitmaps alive
while the fight's page holds 20 MB: at most 8 MB; main 256 to 306); H1 THE HALL UNPACKS NO WHOLE SHEET (the town screen's whole sheets
loaded, BohemiaSheets.stats.whole, 0). A second boot: H2 THE SAME STILL (every man a still, from his atlas and from his whole sheet, a
hash of every byte); M1 THE MAP IS NOT SEEN WHEN IT LETS GO (the zoom's own opaque pictures cover all 45 points of a 5 x 9 grid; a
pixel test was tried first: two shots in a row already differ by 2.6 million pixels while the zoom moves); P5 A FINISHED FIGHT LEAVES
NO PAGE BEHIND (home, collected: at most one fight page, the camp's warm one, and no spoils page); plants H3 (__SHEETS_WHOLE_ONLY), M2
(the open map: points uncovered), M3 (__MAP_LETS_GO_AT_LANDING), P6 (__SHELL_LIST_OFF and __POPS_KEEP_GONE) read red.
**On the shipped code: 13 passed, 0 failed** (S1 the most 575 MB, 175 over the target; PLUMBER 13's count, every picture unpacked,
795; S2 left on the map 437 to 489; S3 0 0 0 0 MB; H1 whole sheets 0, atlases 11 to 56; H2 6 men, 6 stills, the same pixels; M1 0 of 45
points uncovered; P5 alive after a road fight: the demo, the map, the town screen, no fight page and no loot page; plants H3 9 whole
sheets, M2 45 of 45 uncovered, M3 289 MB beside the fight, P6 the fight and loot pages kept).

## 5. The road to 400 (named, measured; the next PLUMBER's, in this order)

0. **THE MAP'S PEOPLE SHEETS AT THE SIZE THE MAP DRAWS THEM** (row 769, CHARACTER 2 / WORLD 13 with PLUMBER): 287 to 303 MB in a lit
   valley, the floor under every step. The map draws a man a few dozen pixels tall at its opening stop and at the walk's size only at
   the street stop: a sheet unpacked at half its size (createImageBitmap resizeWidth, off the thread) serves every stop but the
   street's, and the street's whole sheet is asked as the camera nears it, the way the painter's tiles sharpen; the zoom down into a
   fight goes to the street stop, so its stop picture asks the whole sheets first. About 150 to 200 MB off the floor. Measure the
   street's sharpening on a slowed phone first: a soft man for a beat is a frame he sees.
1. **the town's idle sheets, 92 to 176 MB in 25 to 56 at a hall** (2048 x 443 each): the walkers' bare sheets and the hall's men's
   carry and gun sheets, the men drawn in ONE facing (HIRE_FACE) on a 96 x 120 card: 7 of 8 facings unpacked for nothing. The idle
   module (engine/bohemia_idles.js, ANIMATION's) could cut a sheet to one facing's cells off the thread.
2. **the map's people under a town, 81 to 139 MB**: kept so the crowd is there the moment he leaves (PLUMBER 13). Let go under a town
   only if they land under LEAVE's shrink on a slowed phone (measure the shrink against the landing first).
3. **the map's land, day and lights, 44 MB** (VBC.day, VBC.lights, 2400 x 2400 each): the lights layer is drawn only at night.
4. the way home: the zoom's kept pictures (38 MB) beside the map's sheets as they come back.

## 6. Gates run (rule 13: the pre-push pass on the files in this diff; the full suite unmeasured since the suite line)

On this build (rebased on main d15df7643): A WHOLE SESSION FITS A CHEAP LAPTOP 13/0, TWO FIGHTS AND TEN TOWNS 14/0 (U1 left on the map 0 MB after each of the ten towns, U2 1 to 2
MB of pictures, L1 +0 pages over five towns from the first, B1 the most 548 MB), VOTE TAB 66/0, DEMO IS CURRENT 16/0, DEMO BUILD 25/0,
PAGES PUBLISH 31/0, THE WEIGHT 7/0, THE PATCH LAYERS 9/2 (R2 and R5, the same on main d15df7643: EYES 4's and PLUMBER 14 B's hook lines
and a helper of bohemia_sheets.js; this build adds no marked block), CAMP AND HIS PLACE (upright) 7/0. Before the rebase, on the files of this diff: THE HIRE SHOWS THE WHOLE MAN 10/0,
MORE RARE HIRES 14/0, THE RARE MAN AT THE POST 10/0, THE CAMERA FEEDS 25/0, THE MAP'S STREETS JOIN 6/0, THE NEAR END IS THE BLOCK 7/0,
THE TIME OF NIGHT 14/0, IN AND OUT THE IPHONE'S WAY 8/0, DEMO IS CURRENT 16/0, DEMO BUILD 25/0, VOTE TAB 66/0, PAGES PUBLISH 30/0, THE
WEIGHT 7/0, THE CARCASS AND THE VULTURES 9/0, THE KILL GOES IN THE STASH 13/0, THE PHONE 268/0, A SHEET IS READ ONCE 4/0, NOTHING POPS,
VOICES CLEAR 38/0, NO FREEZE OVER HALF A SECOND 9/0, THE FOURTEEN EYES FOUND (the suite's two parts with F527 and F538) 62/7 and 23/0.
RED, THE SAME ON MAIN (a worktree): THE FOURTEEN EYES FOUND F530, F533, F536 (main 13/6 on the same three); F531 quarantined; THE MAP
STANDS TALLER 20/6 both (W1, W3b, W4, quarantined UNSURE, WORLD's); THE PATCH LAYERS R2 both (hook lines in four pages, other lanes';
this build adds no marked block: its fixes are written as their owning code); THE NEW BUILDS, THE IPHONE'S WAY main 1/3, this build 2/2
(N1 the 33-man fight no longer ends by itself on AUTO inside the walk, N2 its canvases 374 to 375 MB: COMBAT's; N3 everything alive at
it 789 MB on main, green here).

[bb Battle Brothers keeps one battle in memory at a time; when the field is won the battle is gone, and the world map never carries
its people into the fight]
[analog horror: the map goes dark the moment the zoom has its last picture, and a finished fight leaves no trace in the machine, only
the bodies on the block]
