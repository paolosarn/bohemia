# PLUMBER 12, 12/2/26: NOTHING PILES UP (BUILD 12/2o)

VAMILY rule 507 (Paolo 12/1: 'I can't do two successful battles in a row without a crash, and that includes leaving in and out of
cities too'), PLUMBER 11's NEXT (a): the new builds' walk to its end and the alpha's path; BESTIARY 6's ask (3): 33 men on a phone's
board. Rule 495: every fix at its root, in its owning module. Rule 461(c): gates in the foreground, nothing waits on a tap.

## 1. His path on main first (8664a0f35)

TWO FIGHTS AND TEN TOWNS 5/0 on main. The printed iPhone count at a step's most: f656 f718 t625 t803 t676 t733 t729 f767 f760 t711
t702 t765 t877 t711 MB (768 the budget). The towns swung 625 to 877 with the same code: that swing is what this round chased.

## 2. The town screen let go of its sheets only by forgetting them

engine/bohemia_idles.js release() (RUN 10/24, __THE_TOWN_LETS_GO__) did `IM = {}`: the town screen's idle sheets (bitmaps since
11/26) stayed alive until the browser's next garbage collection. MEASURED (the demo upright, a town opened and left, nothing
collected): 62 to 83 MB of them still alive on the map 9 s and more after he left, into the next town, whose own sheets came in
beside them. The crash gate never saw it: its walker collects twice after every step to read what is LEFT, and a phone collects
when it likes.

Walked his path (fight, fight, five towns, fight, fight, five towns) with nothing collected, the town screen's sheets at each visit's
most, the old code against the new, same instrument, one boot each:

| visit | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|---|
| before | 21 | 34 | 20 | 23 | 40 | 13 | 32 | 51 | 72 | 85 |
| now | 17 | 19 | 19 | 21 | 17 | 19 | 19 | 21 | 17 | 19 |

Before, the same people's sheets were fetched again beside their uncollected copies (duplicates named per visit; 85 sheets, about
290 MB, at the tenth town). FIXED AT THE ROOT: release() closes every bitmap it made (`ImageBitmap.close()`: the pixels go that
moment, whoever still holds it), and a sheet still on its way when it is let go is closed as it lands. A picture (the old way, a
browser without bitmaps) is forgotten as before. 0 page errors; the town draws its people again on the next visit (a screenshot of
the first town after two fights: 13 sheets in by 0.8 s, the crowd drawn).

## 3. The fight's recorder made a canvas every frame for every tinted man

BESTIARY 6's ask: twelve killers of level 10 in late kit, day 50, a three-skull job's band (21 men; 9 on the board at the bell, the
rest from the edge) on AUTO at 4x, the iPhone's count (tools/bohemia_the_new_builds_iphone_walk.js, PLUMBER 11's, run to its end
for the first time this round). The fight's canvases at their most 432 MB against the iPhone's 256; 162 MB of it 305 canvases made
by `MANC.op`. slices/BOHEMIA_FIGHT.html's recorder (__A_MAN_IS_DRAWN_ONCE__, COMBAT FOUR 11/22) copies a draw whose source is a canvas
remade between frames, and the hit's red, the punch and the weapon's flare all tint into one scratch canvas (tintOver): a NEW canvas
for every tinted draw of every man every frame, garbage the moment the man was played. A copy lives only until that man is played
straight at the end of blitMan (a man with one is never kept), so the copies are now a POOL, emptied at each man's start and used
again. MEASURED (the same fight, a probe every 4 s): the recorder's canvases 1 MB steady (before: 2 -> 45 MB in 30 s, 162 MB in the
long fight); the fight's canvases flat near 200 MB.

TRIED AND NOT SHIPPED, named: (a) keeping a man's kept canvas when a hit makes him straight for a frame (97 canvases for 33 men,
about 45 MB of garbage at the most): A MAN IS DRAWN ONCE read one man different at night 3 runs of 3 with it (M2n, 7,877 px on c4),
0 of 2 without; (b) freeing a dropped kept canvas at once (width 0): the day read worse (worst 22 against 1). Neither is the root
of the 432 MB; COMBAT or the next PLUMBER can take (a) with a test of its own.

## 4. The map let its people sheets go under the fight, not its idles

PLUMBER 8 (11/27) let the map's people sheets go under every fight and took the idle sheets back the same round, because the idle
module only forgot them and the map's own MAP_IDLE_CV (a standing man's frame keeps the sheet it was cut from) kept them alive:
every fight fetched them again beside the old ones. With release() closing (section 2), that hold no longer matters: under the fight
the map now releases its idle sheets too (closed), forgets the frames cut from them, and fetches none while held; as the fight ends
the next draw asks again, and a standing man shows his still until his idle sheet is in. MEASURED (his_path, two road fights, the
same build with and without): left on the map after a fight 377 against 491 MB, the most 794/631 against 862/764 MB; the map's
bitmaps under the fight 146 against 257 MB.

## 5. The new builds, the iPhone's way, before and after (the demo upright, CPU 4x)

| phase | before | after |
|---|---|---|
| six towns opened and left (all) | 1,245 MB (pictures 760) | 939 MB (pictures 470) |
| back on the map after the towns | 1,190 | 568 |
| the rain and the raft | 1,197 | 930 |
| the 33-man fight on AUTO: canvases | 432 | 290 |
| the same: canvases + bitmaps | 890 | 681 |
| the same: everything | 981 | 941 (339 of it pictures left from the towns) |

The town mix: all six towns opened and left, each its own shops. The raft: rode w19_77 -> w41_29 (7.5 s) and landed in a town.
The fight: came, ended by itself on AUTO in 95 s, came home.

STILL OVER, NAMED, NOT THIS LANE'S CODE: (1) the fight's canvases 290 of 256 in the 33-man fight (the board's bake and ring
45 MB, the ground's blocks as bitmaps 125 MB, the hold sheets 90 MB in 21: one sheet per look on the board; COMBAT, ANIMATION);
(2) pictures (decoded <img>) left by six towns, 470 MB uncollected: each town's day and night pictures and his fight sheet
(fight_rig/you.webp, 17.6 MB, a new Image every visit, five alive at once). A picture of the same address shares its decoded
pixels in a real browser and can be dropped under pressure, so the count overstates these; the honest next cut of the count is
one picture per address (this lane's tools/bohemia_iphone_count.js). (3) After a fight on a slowed phone the map's people come back
4 to 6 s after the way home (since 11/27, PLUMBER 8's let go: the sheets are asked at nfHome and decode during and after the way
up); the idles are asked only after the people land, so they add nothing to it. Asking at the spoils would hide it behind the
spoils screen, at the cost of the spoils' peak: measure first.

## 6. The alpha's path (PLUMBER 11's NEXT (a))

tools/bohemia_his_path.js --alpha --plan ffTTT --rounds 2 --throttle 4: no crash, no reload; documents 16 18 then 18 flat; heap 136
-> 155 MB, flat from the second fight; the town screen holds 0 MB on the map after each of six towns; every step's most 582 to 763
MB (768). Over: the canvases at a fight's most 258 to 274 of 256: 608 canvases of 112 x 112 from decodePlayerFrame (29 MB, the
alpha only: the dead walk's player frames, decoded at boot) and the zoom down's pictures (picOf, 36 MB, at the moment of the dive).
RUN and CHARACTER, named.

## 7. Gates

- TWO FIGHTS AND TEN TOWNS (gates/two_fights_and_ten_towns_gate.js, solo, ~4.5 min) 8/0: NEW U1 THE TOWN SCREEN LETS GO AT ONCE (on
  the map after each of the ten towns, read BEFORE the walk's own collection, the town screen's sheets <= 1 MB: 0 0 0 0 0 0 0 0 0 0),
  NEW P2 PLANT the old release (window.__SHEETS_LET_GO_UNCLOSED: forgotten, not closed): U1 red (81 MB left on the map). The walker
  (tools/bohemia_his_path.js) now reads each page's live bitmaps before it collects (bmPageRaw), a step's most per page (pk.pg), and
  walks with nothing collected at all on --no-collect; tools/bohemia_iphone_count.js SAMPLE returns bmPage (the live bitmaps by the
  page that made them).
- A MAN IS DRAWN ONCE (gates/a_man_is_drawn_once_gate.js) 13/2: NEW M8 THE RECORDER MAKES NO CANVAS A FRAME (over M1's 6 s of AUTO,
  canvases made while a man is taken down: 1, for 39 men's draws with a tinted copy), NEW P8 the old way (window.__MANC_COPY_EACH)
  caught by M8's test (17 canvases for 11). M3 THE HIT'S RED and M7 THE KEPT WAY IS WATCHED are red on main without this (COMBAT's).
- IN AND OUT THE IPHONE'S WAY 8/0 (I6: the map let its sheets go under each fight and had them back, 17 of 17, 19 of 19; I4 753 MB).
- PAGES PUBLISH 30/0: main was red, 900.13 MB of the 900 cap (the 12/2 VOTE cards, +0.84 MB since 639028082). A measured dead kind:
  his place's proof renders (records/target/home_settlement/gate/, 78 files, 3.6 MB), published only because his place's loaders
  name the folder; they build manifest, plates, near and pieces only; gates/home_settlement_gate.py reads them from the disk. 897 MB.
- THE PATCH LAYERS ONLY GO DOWN: this build adds no block and no hook line (its fixes sit in the owning blocks, named in words);
  R2 and R5 red on main from other lanes' 12/1 and 12/2 builds (FIGHT 456 > 422: COORDINATOR's dog +22, COMBAT 8; R5 a pasted fill).
- DEMO BUILD 25/0, DEMO CURRENT 16/0.

## 8. [bb] and analog horror

[bb Battle Brothers runs on a PC with gigabytes to spare; on his phone a tab that grows past what Safari allows simply dies: what a
screen puts away must be gone the moment he walks out, not when the browser gets round to it]
[analog horror: the town forgets its people the second the gate shuts behind you; they are drawn fresh when you come back]
