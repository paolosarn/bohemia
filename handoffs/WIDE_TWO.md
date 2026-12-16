# WIDE TWO -- the handoff block (written only by WIDE TWO; opened 12/15 by the coordinator, ask row 1220, standing screen law 17; newest on top)

WIDE TWO (session_01GKDyustcbWSrZw1gVWDxJ9): 12/15 LATEST -- ask row 1220 (Paolo 12/15 on his laptop, the Mob's town with THE PIT: 'why is
the left side of the screen so empty and my phone is on the right side hello???'; his screen
records/paolo_screens/PAOLO_THE_TOWN_LEFT_EMPTY_ON_THE_LAPTOP_12_15_26.jpg).
BUILD 12/15zx - THE TOWN FILLS THE LAPTOP (shipped to main, the demo re-cut). Ask row 1220 BUILT, NOT YET SEEN. No VOTE card (rule 580: a fix, not a look choice).
Record: records/BOHEMIA_WIDE_TWO_THE_TOWN_FILLS_THE_LAPTOP_12_15_26.md (what was wrong measured, what changed, after, the gate, not done).

DONE (every switch named is a checker's way back to the old):
- THE WIDE TOWN HOLDS ITS MIDDLE: on a computer's wide glass, at the fit, a town stands on the fit's own middle every layout; no held centre
  (the burnt-house look, a centre from another picture or phone, where()/lookAt()) survives a layout. Phones keep their own camera.
  BOHEMIA_SETTLEMENT_SCREEN.html layout() + wideHold(). __WIDE_TWO_OFF.
- THE TOWN GOES ON: every wide town picture's two opened sides (RUN FIVE's 600 px of plain ground) now carry the town's next buildings
  and its clutter, rendered in Blender with COOK's builders, the town's kit, RUN FIVE's camera and the master rig, laid on over a shadow
  catcher, day and night, measured into settlement_walk.json. tools/bohemia_wide_two_the_town_goes_on.py (venv: python3.11 -m venv bv &&
  bv/bin/pip install bpy==4.2.0 numpy pillow scipy; about 4 minutes a town). Its per-town json (what stands where) in
  records/target/wide_two/goes_on/. It keeps the originals in records/target/wide_two/goes_on/base/ (LOCAL, not committed): a re-run on a
  fresh box first needs the originals back (git show <sha before this build>:slices/settlement_ground_towns/<slug>.webp, and the blocks
  from that sha's settlement_walk.json), or it lays onto its own layer.
- ITS PEOPLE: the walkers' lanes run on into the room's side strips on a computer's wide glass, never into the phone's ground
  (busyLanes -> wideLanes).
GATE RESULTS ON MAIN d0d971fe9 (the build, live: pages run success 12/16 00:13 UTC): his 1910 x 850 W1 to W6 green (every town 0 px off,
Caravans and Cartel -11; bare 0 to 2 percent, strips to 24 px; nobody, no door under the phone; walkers in the strips 9 of 13); 2560 x 1080
W1 to W5 green (Caravans -22; bare 0 to 2 percent); 1366 x 657 W1 to W5 green (up to -28; bare 0 to 3 percent); 1920 x 1080: W2 (camera on
its own fit), W3 (bare 0 to 2 percent), nobody under the phone and W5 green, OPEN the armourer's door under the phone in Anarchists, Blues,
Church, Reds (ask row 1276); 1366 x 768 (the run before, same code but W5's bar): camera on its fit, bare 0 to 3 percent, the armourer under
the phone in Blues, Church, Reds (row 1276), the phone 1.43 = WIDE ONE's rule; phones: upright 1 and its own camera (hold false). Planted:
W1, W2 (365 px, his screen), W3, W4 red. The full gate needs about an hour on this box; --glass=<list> runs a part (two container restarts cut
the last full run, so it was run in parts).
GATE: THE TOWN FILLS THE WIDE GLASS (gates/the_town_fills_the_wide_glass_gate.js, registered); WIDE_TWO_PLANT=1 turns W2, W3, W4 red.
EYES TOOL: node tools/bohemia_wide_two_towns.js <outdir> <his|laptop|cheap|up|side|WxH> [Town,...] [--slow=<ms>]: every town from his late
save at one glass, the whole screen shot, its numbers beside (BohemiaSettlement._wideTwo).
NEXT (in order):
  0. ASK ROW 1276 (filed by this lane): on a full 16:9 screen the town's frame is wider than the room, one door (the armourer) under the
     phone in 3 or 4 towns. Taller wide pictures: continue each town's ground south about 240 px (RUN FIVE's go_on 'south' and its
     strip render, the town in the scene) and re-lay this layer's south things; then the gate's 16:9 legs become W1 and W4 like the rest.
  1. The exact moment his camera left the fit is not reproduced from the late save (arrival, the talk, every sheet, the Pit, a slow
     picture list all stayed on the fit). The hold makes it moot on a computer; if he sends another off-centre town on a laptop, read
     BohemiaSettlement._wideTwo().hold (false means the hold's conditions were not met there: a camp, a pinch, a flip, a glass under 500).
  2. A new streetlight in the margins stands dark at night; a light pool needs the ground re-rendered under it (RUN FIVE's tool with the
     margin things in the scene, about 20 minutes a town on 4 cores).
  3. The upright pictures are untouched (the phone's corner keeps the town's own plain ground, 10/27).
