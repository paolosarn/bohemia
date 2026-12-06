# UI NINE: THE MAP READ ONCE A TICK (12/6/26)

UI EIGHT's NEXT (1) (handoffs/UI_FOUR.md 12/5): 'the phone's tick in a town asks the map's state three times a tick (P.state:
whichScreen, paintHome, stripPaint; ~60 ms of 5.4 s at 4x): once a tick'. VAMILY rules 480(c) (never choppy, for nothing), 482, 495,
512. Build: BUILD 12/6v - THE MAP READ ONCE A TICK, AND NO PLUS ON A SUPPLY. VOTE card ui9-the-map-read-once-a-tick-12-6 (ui, STAND-IN: the four runs as bars).

## s1 MEASURED FIRST

The demo, a new game through the door (K7QM9X), in the first town, the CPU slowed four times; the city frame's BohemiaPhone.P.state
wrapped (counted and timed) for 5.4 s. Two runs on main's phone: 82 reads, 124 ms; 85 reads, 140 ms. At 1x, over the phone's own
ticks (each tick paints the top page's phone once, BohemiaPhone._paint): 61 reads in 20 ticks, three a tick.

## s2 BUILT

slices/bohemia_phone.js: tick() wraps its body (tickOnce) with a per-tick read: mapRead(L) hands the tick's first BohemiaPhone.P.state
to whichScreen, paintHome and stripPaint's camp read; out of a tick (a press, a gate) it reads afresh. Inside one tick nothing on the
map moves (one thread), so no reading goes stale. After, the same two runs: 29 reads, 68 ms; 28 reads, 70 ms. At 1x: 21 reads in 20
ticks. The reads left outside the tick are the presses' own (slide hold, speeds) and stay fresh.

## s3 THE GATE

gates/the_map_read_once_a_tick_gate.js, THE MAP READ ONCE A TICK, in the suite (~2 min): T1 in the first town at most 1.5 reads a
tick (1.05), T2 the phone still answers, T3 nothing threw; PLANTED the fresh read every time: 3.05 a tick, red.

## s4 NEXT

UI EIGHT's NEXT (2): the top bar's tbPaint took one 148 ms task at 4x (bohemia_ui_materials.js, every 500 ms): measure, paint only
what changed.

[bb Battle Brothers: the world map's UI reads the world's state once a frame and every panel draws from that one read]
[analog horror: one clerk reads the ledger aloud once; the three typists copy from what he said]
