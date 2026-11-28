# HOME BASE 6 -- HIS PLACE, SHARP AND WALKING (11/28/26): VAMILY rule 496(d), ask row 789

PAOLO 11/28 (in ARMORY 3's chat): 'the menu screens are like really good looking and then the fucking camera view of our settlement
makes everything look like dog shit. I want it to be basically as good looking as loading screens... and then no one was walking
around... Why can't there be more pixels on the screen?' ARMORY 3 built 11/28k (one camera, the plots on the land, a tap builds on that
plot) and 11/28l (the plate and the lens layer made at the loading screen's 432 x 768 / 768 x 432) in HOME BASE's code and handed the
rest back: his buildings at that size, and his people walking.

## MEASURED BEFORE
- His buildings on the footage were the PS1 pictures (180 x 320 frame) blown up 2.4 times over a plate made at 432 x 768: every thing of
  his read as a few blocks on a sharp ground (the shed 32 x 22 pixels scaled to 77 x 53).
- On the footage the only people were those who stand: who lives there (at the front plots or the build they work), his men at his
  buildings, the camp's staff. Nobody moved from where they stood.

## WHAT IS BUILT
- HIS BUILDINGS AT THE LOADING SCREEN'S SIZE: all 18 pieces, every state and beat, every plot of their rows, rendered again through the
  one camera at 432 x 768 and 768 x 432 (Cycles, the same rig, the same night under sodium, the same act's look baked by the same
  medium) into records/target/home_settlement/pieces_hi/, listed in the manifest's hi.pieces; the screen draws a piece from there one
  to one (never scaled) and falls back to the PS1 picture for anything not made yet.
- A FIFTH OF THE TIME: at that size Cycles renders only the part of the frame each piece stood in at the PS1 size (its cut there,
  scaled, a tenth of the frame round it for its shadow and the lens): the same picture, two seconds a render instead of twelve.
- HIS PEOPLE WALK: the block's two walks (the yard walk inside the gate, the gate walk up the middle between the front plots) are put
  through the camera's lens in the pipeline (walks_px, a point every half metre with the height a man is there); people of his place
  walk them on the footage: out, a stop at the end facing the plots (a work clip where the sheet has one), back, a stop, at a man's walk
  (1.3 m a second), on the footage's own six frames a second, IR-pale with a dark edge and a shadow like everybody on his cameras. Two,
  and one more for every two who live there, five at most. Their looks are the place's own walkers (the town's busyPool: never one of
  the people who stand there). Nobody can tap them: whoever matters stands still (rule 131).

## WHERE IT LIVES (rule 495)
- tools/bohemia_home_settlement_pipeline_11_3_26.py: _hi_border (the part of the frame to render), _cut (ONE bake for post, post_add and
  the new post_hi_pieces; post and post_add each carried a copy of it before), post_hi_pieces, WALKS / walks().
  Run: `uv venv v --python 3.13; uv pip install --python v/bin/python bpy==5.3.0 numpy pillow`; then BOHEMIA_HOME_HI=1
  BOHEMIA_HOME_RAW=<scratch> BOHEMIA_BPY=v/bin/python: `v/bin/python tools/...py empty`, `v/bin/python tools/...py piece <pid> [--behind]`
  for each piece (--behind where the manifest's rows say so), then `python3 tools/...py post_hi_pieces` and `python3 tools/...py walks`.
- slices/BOHEMIA_SETTLEMENT_SCREEN.html, inside the feed's own code (no new block, no hook): hfPieceAt (the picture at the plate's size,
  else the PS1 one), the piece draw and its hit test (HF.picK), the warm list; busyPool (the town's walker choice, now one function the
  town and his place share); homeFeedWalkers and the walkers drawn in depth with his people; read hooks window.__HOME_WALKERS,
  __HOME_FEED_DRAWN().sizes.

## FOUND AND FIXED ON THE WAY (rule 495(a): at the root, in the one bake)
- THE SPECK CLEANER'S LIMITS WERE IN PS1 PIXELS: at 2.4 times the size a 149 px black puddle (the shadow subtraction's residue) stayed
  under 'main' on three front plots. _no_specks takes the picture's scale now (its 3, 8 and 64 px limits grow with it).
- ...AND IT FOUND THE PIECE BY WHAT TOUCHED THE TOP OF ITS CUT: one stray black pixel at the top of 'main''s cut on two plots made the
  250 px building read as a speck under it; the scaled limit then threw the building away and kept the pixel. Now the piece is its
  biggest part and what touches the top (a lone black pixel or two is never the piece), and a lone black pixel or two goes wherever it
  is. Run over the PS1 pictures already made (the pipeline's own `specks`): 15 cleaned, 30 stray black pixels gone; THE HOME
  SETTLEMENT GATE's S8 (the pipeline's own cleaner as the ruler) green on them.
- A SIZE CHECK WAS THE WRONG TEST: the PS1 cuts carry long faint shadow strips the new size does not, so their widths differ from 0.3
  to 7 times; the gate compares where each picture's solid part stands on the frame instead (all 512 within 12 px at the new size).

## PROOF (pre-push pass on the merged tree; full suite unmeasured since PLUMBER 8's line)
- HIS PLACE, SHARP AND WALKING (new): data 5/0 (S1 512 of 512 where the PS1 one stood, S2 98 percent more shades, S3 the walks), the
  demo 9/0 upright and 9/0 sideways (D1 4 of 4 of his buildings drawn from the new size, D2 two of his people walking on their walks,
  D3 who stands stands still, P2).
- ONE CAMERA, AND IT BUILDS 13/0 each way; HIS PLACE, HIS WAY 26/0 each way (the paint reads the new pictures' own pixels: HF.picK);
  THE STAFF PUSH A CART 21/0; THE HOME SETTLEMENT GATE 15/0; YOUR PLACE, PLANTED 150/1 upright (D22 only, ask row 787, red on main);
  PAGES PUBLISH 30/0 (879 MB: the new pictures are 3.1 MB); PATCH LAYERS 9/1 (R5 42 > 41 is another lane's hz/rngOf, the same on main).
- VOTE card home-base-sharp-and-walking-11-28: a clip, upright then sideways, the whole screen ten seconds then close on the plots and
  the walks at the phone's own pixels (tools/bohemia_home_base_sharp_and_walking_card_11_28_26.js --only <profile>, once each way).

## NOT DONE, NEXT
- His people walk the two walks nothing stands in front of; the walks between the rows (behind his front buildings) need the walkers
  drawn in depth with the pieces (the pieces are drawn far to near, the people after them all): the next step if he wants more walking.
- The PS1 pictures of cameras 2 and 3 (5.9 MB of pieces, 2.8 MB of plates, lens layers and gate pictures) still ship; one camera (rule
  496(a)) makes them dead: a DEAD_KIND in tools/bohemia_publish_list.js with its tell when the site needs the room.
- Plan A2 (what a spot gives: scrap, food, whose streets, raids, distance), G (the first desk short), ask row 787 (D22).

[bb Battle Brothers' towns are busy with people who are not yours to click; his place is too now, and the ones who matter stand still]
[analog horror: two strangers walk his yard at 3 am on a security camera, and nobody knows their names]
