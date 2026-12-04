# PLUMBER 13, 12/4/26: A PICTURE COUNTED ONCE, AND A TOWN FREES WHAT IT DREW (BUILD 12/4zzd)

VAMILY rule 507 (Paolo 12/1: 'I can't do two successful battles in a row without a crash, and that includes leaving in and out of
cities too'), PLUMBER 12's NEXT in order: (a) the count's double count; the town visits over the iPhone budget (EYES 3 measured 804 MB
of 768 at the eighth town, 12/2); his path kept flat on the budget; 33 men on one board (BESTIARY 6's ask (3)). Rules 495 (every fix
at its root, in its owning module), 480(c), 482(c), 461(c) as amended (gates in the foreground, nothing waits on a tap).

## 1. The count read a picture once per element; a browser decodes it once per address

tools/bohemia_iphone_count.js SAMPLE counted every `<img>` and `Image()` as its own decoded copy. In WebKit (CachedImage) and Blink
(ImageResource) every element of one address shares one decoded copy in the memory cache, frames of one origin included: five
`Image()`s of his fight sheet (fight_rig/you.webp, 17.6 MB) read 88 MB. NOW a picture counts once per address; `imEach` keeps the old
count so a reading says what the old count would have printed, and `imPage` / `cvPage` split pictures and canvases by the page that
holds them. WHO lists a picture's MB once, with the count of elements beside it.

Re-read with it (his path, the demo upright, the CPU slowed 4x): the old count over-read his path by 13 to 237 MB at a step (the
most at the tenth town, 1,244 against 1,007). The budget lines that quote the count (TWO FIGHTS B1, TWENTY FIGHTS C4, IN AND OUT
I4, CAMP AND HIS PLACE K2 and H2) keep the budget itself (768), so none moved; their readings drop.

## 2. Honest, his path still climbed the way a phone carries it

`node tools/bohemia_his_path.js --plan ffTTTTTffTTTTT --rounds 1 --throttle 4 --no-collect` (nothing collected: a phone collects
when it likes), main cb6701e27 with the honest count:

| step | f | f | T | T | T | T | T | f | f | T | T | T | T | T |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| at its most, before | 713 | 578 | 619 | 736 | 808 | 776 | 869 | 607 | 578 | 646 | 803 | 908 | 1,001 | 1,007 |
| left on the map, before | 420 | 441 | 557 | 680 | 594 | 715 | 553 | 438 | 442 | 592 | 730 | 847 | 939 | 952 |
| at its most, now | 552 | 545 | 544 | 493 | 532 | 513 | 548 | 543 | 569 | 526 | 564 | 543 | 579 | 527 |
| left on the map, now | 405 | 411 | 411 | 412 | 413 | 415 | 416 | 420 | 437 | 445 | 446 | 446 | 447 | 447 |

What climbed, by WHO: the pictures alive 181 -> 510 MB over ten towns (every town's day and night pictures, 14 MB each, and its tall
pieces, 8 MB each, still decoded on the map behind the next town), the shell's canvases (the town door's whole-glass stand-ins,
1170 x 2283, 10 MB each), and the map's idle sheets under every town (99 to 164 MB, 18 sheets of 2048 x 1510 on the worst start).

## 3. The fixes, each where its cause lives

1. **A screen put away frees what it drew** (NEW engine/bohemia_let_go.js, rule 495(b): one place): `picture(im)` lets an `<img>` go
   of its address (handlers off, src and srcset removed: the shared decoded copy loses this holder that moment, and a dead
   CachedImage is the first thing WebKit's memory cache prunes), `canvas(c)` empties to 0 x 0, `bitmap(b)` closes, `all(cache, keep)`.
2. **slices/BOHEMIA_SETTLEMENT_SCREEN.html townLetGo**: the town's pictures (TOWN_IMS, PIC, his sheet LEAD.im and its dusk copy, the
   hire figures, his place's footage) were let go by forgetting; IDLE_DUSK (the night copy of every idle sheet drawn) was never emptied
   at all. Now each is freed; the town's own glass (#cv, 10 MB at the phone's pixels) is emptied while hidden and laid again when it
   shows. `townHolds()`: hidden and holding a picture again, the town lets go again on its next look. `BohemiaSettlement.letGo()`:
   the map's loopClose lets the town go the moment it hides it, not on the town's next tick. Plant: `window.__TOWN_LETS_GO_UNFREED`.
3. **engine/bohemia_rig_bodies.js**: release() frees the stills, walks and 3D bodies; the foot finder's canvas (made to be read once)
   is emptied after the read; a walker's table that lands after a release asks for no picture (MEASURED on the gate: the first town
   after two fights, slowed, was left before its walkers' tables were in, and their eight sheets, 46 MB, were fetched behind the
   closed town).
4. **slices/bohemia_motion.js drop()**: a morph's stand-in is a copy made for that morph; dropped, its canvases are emptied.
5. **slices/BOHEMIA_CITY_WORLD.html mapHold(why, on)**: the map is held for two reasons, a fight over it (__mapSheetsLetGo, as
   before) and a place over it (loopOpenTown, the camp's door; loopClose lets it go). The first reason lets go of the idle sheets
   (closed) and of the land past the city at the glass's pixels (VBV.cv, 2490 x 3663, 35 MB, a worker's picture asked again by the
   first draw that needs it; vbViewTick paints nothing and vbViewLand keeps nothing while held). The people sheets, the ground and
   the land's bake stay, so the crowd and the map are there the moment he leaves. Plant: `window.__MAP_IDLES_KEEP_UNDER_A_PLACE`.
6. **slices/BOHEMIA_FIGHT.html mancLetGo**: a man drawn straight for a frame (a hit's red, a punch, a flare) let his kept picture go by
   forgetting it and made a new canvas on his next kept frame: 109 kept canvases alive for 33 men, 45 MB. Now a kept picture let go
   waits in MANC.spare and the next man to keep one takes it (cleared and drawn whole, as a man's own is when he changes). Plant:
   `window.__MANC_KEPT_EACH`. A MAN IS DRAWN ONCE M2 and M2n (the same man to the pixel by day and at night) green with it.

## 4. A fight's phases, the canvases at their most (the demo, three road fights, 4x)

| phase | before (main) | now |
|---|---|---|
| the way in | 258 | 207 to 227 |
| the fight | 246 to 258 | 207 to 227 |
| the way home | 242 to 251 | 215 to 218 |

## 5. 33 men on one board (BESTIARY 6's (3))

tools/bohemia_the_new_builds_iphone_walk.js (PLUMBER 11's walk; six towns, the rain and a raft, twelve killers L10 late kit against
a three-skull band, 21 men, on AUTO at 4x): PLUMBER 12's after 290 / 941 MB (canvases / everything) -> 253 / 643, then 215 / 650 on
the gate's own run; six towns 939 -> 593; the raft 930 -> 566. NEW GATE: THE NEW BUILDS, THE IPHONE'S WAY (gates/
the_new_builds_the_iphones_way_gate.js, PLUMBER 11 named it and never wrote it; solo, 259 s): 4/0.

## 6. The gates

- TWO FIGHTS AND TEN TOWNS 14/0 legs with its plants: L1 now counts PAGES ALIVE (each page's own tag, a WeakRef made by the top
  page's function; IC.PAGES): since UI SIX's 12/2r the phone's round marks are SVG pictures and an SVG picture is a document of its
  own while the memory cache keeps it, so the documents climbed in towns with no page kept (21 22 22 22). The tag is made by the top
  page on purpose: the first version made the WeakRef in each page's own realm and kept every fight's page alive from the top's list
  (measured, 3 after 3 fights, caught and moved). B1 JUDGED (rule 507(c) 'on the iPhone budget'): every step's most at most 768 MB,
  canvases at most 270 (the most 731 to 738 / 236 to 237 over three runs). NEW L4 (five towns grow what a phone carries at most 16 MB: 491 -> 475, 487 -> 494), U2
  (the town's pictures on the map after each town <= 8 MB: 1 to 2; P3 the old way 109), U3 (each town let the map's idles go, nothing
  held after; P4 the old way). PLUMBER 12's P8 waits for ten blows (a 6 s window with 6 blows read red with no fault).
- A MAN IS DRAWN ONCE 17/0 (NEW M9: 0 kept canvases made new over 6 s of AUTO for 606 kept draws; P9 the old way 5 in 10 s).
- THE NEW BUILDS, THE IPHONE'S WAY 4/0 (new). IN AND OUT THE IPHONE'S WAY 8/0 (I4 740, I5 250). CAMP AND HIS PLACE 7/0 both ways;
  its B1 ratchet PULLED DOWN 104 -> 24 MB (+3 upright, +14 sideways, was 78 to 99: the hidden settlement screen, ask row 799).
- THE RETINUE 29/0, THE BARS OVER THEIR HEADS 12/0, A FRESH PHONE SEES THE DOOR 9/0, COLD BOOT 11/0, THE CAMP READS AT A GLANCE 15/0,
  DEMO BUILD 25/0.
- RED ON MAIN WITHOUT THIS, the same with it (main fbb6315a6, run in a worktree): THE UI MORPHS 38/12, THE UI MORPHS EVERYWHERE 16/3,
  YOUR CREW LIVES IN THE TOWN 5/2 and THE SETTLEMENT IS BUSY (BohemiaSettlement.busy()/folk() throw 'reading 2' on a bare open: the
  12/4 town builds'), A FEW WOMEN AT THE POST W2 (407 of 400 women), THE PATCH LAYERS R2 (FIGHT 456 > 422, other lanes'), TWENTY FIGHTS HOLD MEMORY FLAT C3, C4, C5, P3 (main 189 / 803 / 298;
  this build 186 / 806 / 318, one run each; see 7).

## 7. Named, not fixed this round

1. **TWENTY FIGHTS at night**: from about the twelfth fight the clock is past dusk (a fight costs an hour, COMBAT 8) and the map's
   painter tiles come in twice, day and lights (vbTileLand 13 x 1025 and vbTilesDraw's lights 12 x 1025, 97 MB), beside a night
   board's second bake (21 MB): the canvases at a fight's most 279 to 322 against 256, on main too. The lever is the same rule as VBV
   (the map under a fight keeps nothing a worker paints again), but the tiles are close-in everywhere and the way home draws the
   live map at once: measure the tiles' repaint on the way home first. Mine next.
2. **Two fight pages and two spoils pages stay alive after a fight**, steady (pages 7 after any number of fights; never climbs). A
   kept page is its heap; the shell holds something of the last two. Measure who.
3. The settlement screen throws 'Cannot read properties of undefined (reading 2)' on a bare open (BohemiaSettlement.open with a tier
   and a name): THE SETTLEMENT IS BUSY, YOUR CREW LIVES IN THE TOWN K8a; red on main fbb6315a6 (the 12/4 town builds: WORLD 22).
4. PAGES PUBLISH was 901 of 900 MB on main this round; PLUMBER 14 (d62bf0300, rule 512) took it to 856 the same hour (the futures
   boards, a dead kind). On this build: PAGES PUBLISH 30/0, THE WEIGHT 7/0, DEMO BUILD 25/0.
5. RULE 512(c) (Paolo 12/4, the same hour): the memory a whole session uses about half of today's, a cheap 4 GB laptop's tab, about
   400 MB; PLUMBER owns it. This round's his path reads 473 to 579 MB at a town's most and 625 to 738 at a fight's (the count once per
   address): the road to 400 is the fights first (the map's land and tiles and the fight's board bakes under the fight, item 1) and the
   map's people sheets (106 to 139 MB of bitmaps on the map at all times).

[bb Battle Brothers keeps a town in memory because a PC has gigabytes to spare; on his phone a town he walked out of is gone the
moment the gate shuts, and the map under it rests]
[analog horror: the town forgets its people the second the gate shuts behind you; the map holds its breath while you are inside]
