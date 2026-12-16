# SMOOTH TWO -- EVERY TRANSITION AT THE GLASS'S RATE (12/15/26; VAMILY rule 662(f)(g), ask rows 1227 and 1228)

His words (12/15): 'from the way texts loads on screen to the numbers going up on my battery count to movement to combat i want this
shit to feel like 60 fps this shit is wayy to choppy man!!!' and 'AND ESPECIALLY THE TRANISITONS FROM ONE THING TO ANOTHER NO MATTER
WHAT... ITS FEELING SO FUCKING CHOPPYY!!!!! STORE TRANSITIONS AND UI TRANSITIONS CHOPPY ASF!!!'

BUILD 12/16d - EVERY MOVE AT THE GLASS'S RATE. Engine slices/bohemia_glass_rate.js. Gate gates/the_glass_s_rate_gate.js (14/0 with
--plant). Measuring tool tools/bohemia_smooth_two_measure.js. Handoff handoffs/SMOOTH_TWO.md.

## 1. How it was measured

tools/bohemia_smooth_two_measure.js <profile> <outdir> [throttle] [names|-] [--old] loads his late save (the coordinator's day-52
company, 44,000 batteries, ten killers) on the demo and walks every transition through the door a tap takes (a real tap on the
town's building where it stands on the glass; LEAVE; MAKE CAMP; a pay; a walk to a town ten blocks off and its door). For each it
keeps: every frame the page's thread drew (requestAnimationFrame in the top page; every same-origin page shares that thread), every
long task in every page, THE GLASS: the browser's own screencast, one JPEG per composited frame with its time (a recording: a blank
frame, a flash, a frozen glass is SEEN), and the move's own window from the pop engine's record (tap to landing). --old turns every
switch of the new engine off on the same build: the before and the after are the same code, the same box, run one at a time.
The box: this container, 4 cores, every canvas drawn in software on the page's thread (the driver's own note); a phone held upright
390 x 844 at 1x, and the laptop 1920 x 1080 at 1x. It is slower per frame than his laptop; the comparisons are what count.

## 2. What it was (the before, frame by frame)

| transition | what the glass did |
|---|---|
| the map into a town (his first town of a session) | the plate popped out of the phone, then HELD STILL 1.7 to 4 s (the town's whole page, 250 files, loaded at his tap), then gave way to a NEAR-BLACK screen for 0.6 to 1 s (the door called the town ready when its NAME was up; the picture came after), then the town. Recording: map 78 lum, plate 43, black 18 for 1 s, town |
| the map into a town (again) | 0.44 to 0.54 s to the name, the picture at 1.06 to 1.3 s: the town shown dark for 0.6 to 0.8 s every visit |
| a town into a shop (the smith) | the tap waited 256 to 530 ms with the glass frozen (300 ms with no new frame at all), then the sheet grew in 5 to 6 page frames, worst 150 to 220 ms; icons came in during the slide |
| a shop back to the town | 5 to 7 page frames, worst 63 to 115 ms |
| the hall, barber, clinic, bar | tap to motion 99 to 546 ms, worst page frame in the move 63 to 203 ms, 7 to 11 frames over 16.7 ms in each 300 ms move |
| the board | 417 to 744 ms to motion: the board's own deal (500 to 780 ms in its build, before the move) |
| the phone's pages, its rise and sink, the feed's posts, the plate's lock-in, the town's signs, the bar's tape tear | steps() on purpose: six held poses a second (rule 115(d)'s stop-motion), a slideshow at any frame rate |
| the battery count | one step an eighth note, up to twelve steps, held 250 to 530 ms each |
| a fight's line typing on | four letters every sixth of a beat |
| WHAT WAS ON THE THREAD DURING THE MOVES (CPU profiles) | the phone's 200 ms tick reading the map's state, which in a town dealt the town's whole board again (townRound -> BohemiaBoardShelf.pick: 120 to 180 ms a tick, 1.1 s of the 4.4 s after a town's door); the phone's job list asking the valley's places once per place (353 ms of 4.6 s); the job planner's slices (155 to 264 ms); the town drawing its crowd every frame under a sheet and under its own plate (1.3 s of 4.6 s); the map redrawing under a town on the phone's event (0.4 s, the alpha) |

## 3. What changed (one engine, a marked line in each owner's file)

1. STEPS TO GLIDES (rule 662(f) amends 115(d) on the glass): every one-shot CSS animation or transition and Web Animation drawn with
   steps() is drawn at the glass's rate: a pose list is joined straight through its poses (linear between keyframes, so each pose still
   lands on its beat), two keyframes ease out. Loops (the REC dot, a lamp on the beat, a reel of digits) and sprite strips (a background
   stepping through frames) stay stepped. 51 CSS rules and every stepped Web Animation in the demo now glide; 45 loops and strips kept.
2. A SCREEN MOVING OWNS THE FRAME: BohemiaGlass.quiet(who). The town holds its picture while a sheet or a screen moves over it and draws
   four times a second while its own plate waits; the phone's tick waits for the landing (never past 0.9 s); the job planner waits; the
   town's round and the valley's places are read once and kept up to a second (they only change with the day, the hour, what he holds).
3. THE TOWN IS DRAWN BEFORE IT SHOWS: the door's ready is the town's PICTURE drawn (picIn), not its name; the plate gives way to it in one
   180 ms glide (was three held steps).
4. THE NEXT SCREEN READY BEFORE THE MOVE: the town's page is made the moment his first walk to a town sets out (a first version made it
   in his idle seconds, and its 0.7 s landed on his next tap elsewhere: THE PHONE POPS's settings leg caught it), never at the town's door; the town his walk is going to has its picture fetched and unpacked off the thread while he walks
   (createImageBitmap; kept through the hidden town's memory let go, let go itself after 2 min or at the next warm: one picture, about 14
   MB, never more); a town coming in through the plate is built two frames into the door (the plate already moving on the compositor);
   a sheet's pictures are unpacked (img.decode) before it moves, capped at 160 ms, waiting unseen (never a stand-in plate).
5. THE COUNT RUNS: the bar's battery figure runs through every frame between the beat's ticks (the ticks, SOUNDS' clicks and the crate's
   drop untouched: it passes each tick's own number as that tick sounds); every other count on the bar rolls in a third of a second.
6. THE FIGHT'S LINES type a letter at a time at the glass's rate (the same 24 letters a beat).

## 4. After (the same build, --old against the engine, the phone upright at 1x, alone on the box)

| transition | before | after |
|---|---|---|
| a walk to a town and its door (the plate's wait) | 1.76 to 2.76 s | 0.95 to 1.04 s (the picture warm on the walk) |
| the map into a town: a dark frame of the town before its picture | 8 to 11 frames (the gate's P2) | 0 (L2, 158 to 177 frames watched) |
| the start town's door, plate wait | 1.71 s | 1.36 s |
| the barber, clinic, bar, board's back: worst page frame inside the move | 57 to 166 ms, 7 to 11 frames over 16.7 | 22 to 44 ms, 2 to 5 frames over 16.7 |
| a shop's sheet (smith, armourer, stall): worst page frame inside the move | 72 to 166 ms | 42 to 203 ms (the first sheet of a visit now waits 116 to 232 ms for its icons to unpack, then slides with them in) |
| the town held under a sheet's move | 0 frames | 9 to 13 frames held a move (L3) |
| the battery count, longest stand on its way | 340 to 532 ms | 108 ms (one slow frame of this box), 94 to 101 values (L4) |
| stepped one-shot rules left on the glass | 38 | 0 (L1) |
| the bar's other counts | a jump | a third-of-a-second roll |

The glass's own recording shows every move itself at 17 to 33 ms a frame both before and after (the compositor carries a pop whatever
the page's thread does); what he saw as choppy was everything around the move: the frozen glass before it, the held plate, the black
town, the stepped pages and the stepped count. Those are what changed.

## 5. What it is not yet, said plainly

- 16.7 ms A FRAME IS NOT MET on this box in a town: the town's own drawing at 1920 x 1080 costs about 30 ms a frame here (SPEED ONE's
  freezes outside transitions; the town's crowd), and a shop's sheet still has one 100 to 200 ms page frame: the sheet's own build in
  openB (120 ms, in the tap) and its first layout. The board's deal is 500 to 780 ms in the tap (JOBS / SAY LESS's board): routed.
- THE TOWN'S DOOR still waits about 1 s under its plate (the town's own open: people, shelves, board) and its first frame comes 180 to
  290 ms after the door (the browser laying out the whole town page as it shows). Next: open the warm town ahead, unseen.
- Not yet recorded move by move: the fight in and out and its loading screen, its end screen, the crew screen, the phone's pages, the
  title into the game; the clock's minutes; the fight's health and armour bands (canvas, SMOOTH ONE's board).
- His phone and laptop are faster per frame than this box; the before and after here are the comparison, not his frame times.

## 6. The research behind it (the short form)

- The compositor (Chromium and WebKit): transform and opacity animations run off the page's thread, so a move started as a Web
  Animation keeps going while the page works; anything else (layout, a canvas draw, text) waits for the page. Hence: the move first, the
  work under it, never the work first (the town built two frames into its door).
- img.decode() and createImageBitmap(): a picture unpacked before it is inserted never stalls the frame that shows it (the HTML spec's
  own reason for decode()); a picture decoded on first draw costs that frame.
- Games stream the next place during travel (the walk is the loading screen): Battle Brothers' town screens come up as one picture with
  a fade; open-world games warm the cell you are heading to. Here: the town his walk is going to is warm before he arrives.
- A held pose reads as a slideshow at any frame rate (rule 400(b)); an eased value every frame does not. The beat stays in the sound
  and in where the poses land, not in held frames (rule 662(b)(c)).
