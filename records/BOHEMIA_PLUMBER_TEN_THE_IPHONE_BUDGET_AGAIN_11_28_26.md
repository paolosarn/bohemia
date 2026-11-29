# THE IPHONE BUDGET, AGAIN (PLUMBER 10, 11/28/26; BUILD 11/28zi THE NIGHT IS LAID IN STRIPS)

VAMILY rule 484(a) amended (Paolo 11/27: 'combat keeps crashing, like when I get into combat and then when I finish it, it's insane';
his answer A: the page goes white or reloads by itself, Safari on an iPhone ending the tab for memory), rule 480(c), rule 495(a)(b);
the routine 'the whole budget again' (PLUMBER 8's HANDOFF READY, item 1 and 2); ask row 798.

## THE BUDGET (unchanged, records/BOHEMIA_PLUMBER_IN_AND_OUT_THE_IPHONES_WAY_11_27_26.md)
Canvases at most 256 MB at every step (WebKit's old per-page canvas cap, 256 to 384 MB by device); every live picture (canvases,
ImageBitmaps, decoded pictures) at most 768 MB, half an iPhone tab's ~1.5 GB soft limit. Counted the iPhone's way: nothing collected
by force, every 300 to 400 ms, every canvas in every page (made in code or written in the page), every bitmap, every decoded picture.

## ONE PLACE FOR THE COUNT (rule 495(b))
The registry (REG) and the count (SAMPLE) were the same characters pasted into IN AND OUT THE IPHONE'S WAY and TWENTY FIGHTS HOLD MEMORY
FLAT. They live once now: tools/bohemia_iphone_count.js (REG, SAMPLE, WHO: who made what is alive, a sampler that reads WHO at each
phase's most, the budget's two numbers). The two gates and the new one require it.

## RE-MEASURED ON MAIN (412d3ced, then 3bca2e0a and 7f325b8c after rebases; the demo, CPU slowed 4x, the GPU canvas)
| screen | canvases | every live picture | note |
|---|---|---|---|
| the map at rest | 112 to 156 | 403 to 447 | the map's people and idle sheets as bitmaps 236 to 253 MB, the biggest fixed block |
| a fight in and out BY DAY | 220 | 667 | inside |
| A FIGHT IN AND OUT AT NIGHT | 288 | 731 | OVER: 32 MB of canvas past 256 (no gate had walked a night fight) |
| camp (made on the map, at night) | 274 to 295 | 730 to 751 | OVER: 18 to 39 MB of canvas past 256 |
| his place (432 x 768, his pieces, walkers) | 144 to 195 | 635 to 731 | inside; most of it decoded pictures a collector takes |
| his place, then straight into a night fight | 256 | 715 | at the line |

WHO, at the night fight's most: the board (3200 x 1696, 21 MB), the night board's day kept for a camp (21 MB), the night's DAY COPY
(nightTint2, 21 MB), the lamps' MASK (nightLamps, 21 MB), the ring round the board (3200 x 1979, 24 MB), the map's land (two 2,400-square
canvases, 44 MB). At camp: the camp's board (4740 x 2513, 45 MB), its day copy (45 MB), its mask (nightLampsSteps, 45 MB).
AND CLOSE IN, where the fight draws the ground straight on the glass: every redraw while the camera moved made the day copy and the mask
again at the glass's size (1170 x 2532, 12 MB each) and threw them away: 4 of each in 3 s on this slowed box; at sixty frames on his
phone about 1.4 GB a second of canvas, all of it counted against the page until a collector runs. Zoomed out (the baked board) nothing.

## THE CUTS (each where its cause lives)
1. THE NIGHT IS LAID IN STRIPS (slices/BOHEMIA_FIGHT.html nightPools, nightBegin, nightStrip, nightBulbs, nightEnd, nightSteps,
   nightGround, lightWash, washDraw; nightPass gains dayY; nightTint2, nightLamps, nightLampsSteps and lightMask are gone, folded in).
   A strip of at most half a megapixel at a time: its day copied into one kept scratch, the night's colour laid on those rows (nightPass,
   the ground's way), the lamps' lift worked on the copy and cut by their mask drawn into a second kept scratch, laid back. Every pass is
   per pixel, so a strip is the same pixels as the whole. Two strip-sized canvases kept (4 MB; the page's own let-go empties them), no
   whole copy, nothing made per frame but the lamps' small wash. The ring round the board the same way (nightGround), and the camp's
   page's tasks of about 2.5 megapixels each run their strips (nightSteps). Old way: window.__NIGHT_WHOLE_COPIES.
   PROVED ON ONE PAGE (main's old functions loaded beside the new, the same night board, the demo): the bake differs in 27 to 379 of
   21.7 million bytes by one level in 255; the close-in glass by one (twice by two at a quarter-megapixel strip, not shipped); the camp's
   steps the same as the bake; the ring byte for byte; the page's own night board equal to the new function exactly. Quicker, old and new
   interleaved: the close-in ground 146 to 172 ms against 167 to 193, the bake 130 to 170 against 181 to 230 (this box's software GPU).
2. THE MAP EMPTIES THE LAND IT REPLACES (slices/BOHEMIA_CITY_WORLD.html vbCityLand): the map painted its land again while he fought and
   the 2,400-square pictures it replaced (22 MB each) waited on a collector (three alive at a night fight's most, 269 MB). Emptied the
   moment the new land lands; every draw reads VBC.day and VBC.lights as it draws, nothing else holds them.
3. THE TOWN LETS GO OF ITS OWN PICTURE (slices/BOHEMIA_SETTLEMENT_SCREEN.html townLetGo): hidden, the settlement screen held the town's
   own picture in both lights (his place's 14 MB each) and his place's footage pictures (HF.IM). A town's picture is asked again on every
   open, so it was only weight: let go, and asked again the moment the town shows (loop; a town hidden and shown with no new open has
   its picture back in 3 s, probed). A camp's pictures are its board's, handed in, and the camp's own to let go. And the turn's preloads
   (townPreload, homeBarePre: both shapes' pictures in hand before he turns the phone, on an idle call that can land after he has gone)
   skip a town that is hidden (townHidden). His place's own picture is still held by something past these two (ask row 799).

## AFTER (the merged tree, 7f325b8c + these)
| screen | canvases | every live picture |
|---|---|---|
| a night fight in and out | 248 to 253 (was 288) | 673 to 715 (was 731) |
| camp | 190 to 194 (was 274 to 295) | 622 to 683 |
| his place | 169 to 191 | 592 to 731 |
| twenty fights from the map, upright | 226 to 247, one fight 266 | 670 to 734 (was 711 to 774) |
| twenty fights, sideways | at most 232 | at most 724 |
No crash and no reload over twenty fights each way; the heap flat (111 -> 113 and 111 -> 114 MB).

## THE GATES
- IN AND OUT THE IPHONE'S WAY: its second fight is AT NIGHT now (the first walk of a night fight found the 288); WHO at the most printed.
  8/0 on the merged tree with its plant (canvases 253 of 256, all 702 of 768); 7/0 after the map's land cut (248, 702).
- CAMP AND HIS PLACE THE IPHONE'S WAY (new, two suite entries, upright and sideways, solo, about 4 min each): K1 camp made from the map,
  K2 camp inside the budget, K3 its board page gone and nothing of it held, H1 his place on its one camera with walkers, H2 his place
  inside the budget, H3 nothing of it held, B1 A RATCHET on what the hidden settlement screen still holds after both (78 to 99 MB over six
  runs, the line 104, only down; its holders printed every run: ask row 799). His buildings are earned first a player's way (HOME BASE
  6's tools/bohemia_home_earned.js, rule 497; without it his place drew nothing at full size on main after 11/28zd). On the merged tree:
  upright 7/0 (camp 632 MB / 188 of canvas, his place 714 / 145, held after both +78), sideways 7/0 (629 / 184, 709 / 137, +91).
- TWENTY FIGHTS HOLD MEMORY FLAT: C4 PULLED DOWN to the budget itself (800 -> 768 MB: 734 upright, 724 sideways); C5 stays at 270
  (one upright fight read 266, the rest 226 to 247; the canvases at a fight's most and who held them now printed). ASK ROW 798: P1 and P2
  re-aimed (the dive now empties what it laid, so the old way needs __DIVE_FULL_PIXELS too) and biting (183 -> 274 -> 358 MB); P3 cannot
  bite while the way home keeps no pictures (ask row 800). Upright 12/0 and sideways 12/0 without the plants; the plants 2/1.
- Pre-push on the files changed: THE NIGHT KEEPS ITS COLOUR 6/0, EVERY ENEMY READS AT NIGHT 4/0, THE CAMP LOADS IN ONE GO 6/0 (a run
  before read 9.7 s against its 9 s line once, 7.8 s the next: this box), THE CAMP COMES ALIVE 7/0, HIS PLACE SHARP AND WALKING 13/0,
  THE WHOLE LOOP PLAYS 11/0, THE PATCH LAYERS ONLY GO DOWN 11/0 (the fight page's hook lines 427 -> 426, then 423 -> 422 on the rebased
  tree: tightened).

## ROUTED
- 799 HOME BASE 6, UI FIVE: the hidden settlement screen's 83 to 93 MB after his place (its glass, a draw canvas, the other shape's
  picture asked again while hidden, the walkers' sheets still held after the release, idles).
- 800 COMBAT SIX, MOTION: the way home keeps no pictures on this walk (DIVE.keptPics fills in a later() the landing clears first).
- CAMP FOUR, the next lever in a night fight: the night board's day, kept whole all fight for a camp made right after it (UI.boardDay,
  21 MB of the 8 MB of room left); kept compressed, or let go when the fight ends without a camp asked.
- CHARACTER 2, WORLD 13 (ask row 769 stands): the map's people and idle sheets, 236 to 253 MB of bitmaps all session, the biggest fixed
  block of the budget (idle sheets 2048 x 1502 for people the map draws a few dozen pixels tall).

## ROW 770, THE SAME ROUND: HIS FIRST MAP TAP WAS NEVER DROPPED (THE MAP ANSWERS AFTER BEGIN, M1 red about 6 runs in 10)
Probed his first tap the gate's way (the checkers' valley, the demo at 4x, every pointer event on the map's frame and the top page):
every tap was taken (pointerdown, up and click on the map's canvas, the party set out). But it landed 25 px off its cell: the gate
aimed it before BEGIN lit, and the glass is re-laid at BEGIN (a 49 px bar comes in at the top: the map's canvas 830 -> 781 px tall, its
top 14 -> 63, the land 25 px lower on the screen). On open ground the party went to another cell; on a roof or water nothing, and M1
read 'never'. The gate is re-aimed at the truth (rule 495(a)): the cell is picked as before and put on the glass the moment the finger
lands, and M1 also checks it is open ground. 12/0, 12/0, 12/0 (M2 321 to 595 ms, M11 433 to 783 ms). The jump itself is filed: ask row
801 (UI FIVE, RUN): lay the glass at its playing size before the door lifts. The alpha's block-a-time wake (PLUMBER 8's 11/26zr, taken
back for 770) can go back in (ask row 724).
(A stranger's new game is different: there the first tap after BEGIN lands on the squad's tape (#squadup, rule 236(a)) and skips it, as
it should, and the game starts in a town.)

## NEXT (this lane)
The night fight's room (UI.boardDay with CAMP FOUR), then C5 to 256; the alpha's block-a-time wake back in (724); the frame walk's
biggest red; P3 when 800 lands.

## THE PINCH OUT TO THE FAR STOP (11/29, the routine 'the map's zoom-out freeze'; ask row 803)
The frame walk's page red (661 ms 'PAGE' in the map during the pinch out) taken apart on the demo upright at 4x, four pinches out:
- A CPU profile inside every long task: each is one map draw (render > renderCity), and inside it the time sits in the canvas calls:
  drawImage under mapGroundBlit (7.8 s of the 32 s) and fill under a person's shadow (2.7 s). Measured alone on the page, the same blit
  is 0 ms to record and 10 ms when this box's software GPU draws it, the same for any picture that size; one whole map draw standing at
  the far stop is 17 ms. So those seconds are the page's thread waiting on this box's GPU, not the page's own work.
- The split, every draw timed during the same pinch: 50 ms median, 184 at the 90th percentile, 264 at most at 3 pixels a point; 22, 70
  and 92 at 1 pixel a point. Nine times fewer pixels, 2.7 times less time: about two thirds pixels, a third code (about 5 ms a draw at
  a phone's speed).
- What is real on any phone: 107 of 118 draws in the pinch repaint the whole ground. The map's own zoom shortcut (lay the last picture at
  the new size while the zoom moves) never serves a zoom out at the far stop: no margin round the glass there (MAP_GROUND.M = 0), so a
  shrunk picture never covers the screen; and a pinch draws outside the map's own animation frames, where the exact paint is always
  made. Filed 803 (WORLD 13, RUN): draw from the last picture for the whole gesture with a margin to show, paint exact when the fingers
  stop, measured on a real GPU. Not built here: it changes what the pinch looks like, and its proof needs a phone's GPU.
- For this lane's instrument: the frame walk calls a hitch PAGE when the page's thread is busy, and on this box that includes waiting
  on the software GPU inside a canvas call. A walk at 1 pixel a point beside the 3 tells the two apart; the walk does not do it yet.
