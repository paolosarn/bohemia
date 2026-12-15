# CART TWO: A CART IS NEVER PUSHED BY NOBODY (12/15/26)

Ask row 1208, a bug of VAMILY rule 656(b). Paolo 12/15: 'also in the main map no one is pusshing the cart its just like being pushed by
nobody a ghost its ugly man cmon'. CART ONE's BUILD 12/15o put the stash on the map as a cart; on his phone nobody stood at its handles.

## 1. Reproduced first (tools/bohemia_cart_two_eyes.js, the demo, the map's own draw)

His late save (the coordinator's day-52 company: the founding crew and nine hires; each hire given a real look off the post's own pool,
because the late-save tool's hires carry no look and never stand on the map, where his real hires do) and a lone start (the Lone Wolf).
Three zooms (the whole valley, the default, the near stop), all 8 facings, standing and walking, and a fight's round trip the iPhone's
way. THE PIXEL TEST: each picture drawn again with only the men at the handles hidden; a man is there only if the glass in his box changes.

Two causes, both a cart pushed by nobody:

1. THE CART DID NOT WAIT FOR ITS MEN. The man at the handles is drawn from his people sheet (rig_mix). On an iPhone the map lets every
   people sheet go under a fight and asks them again after (__THE_MAP_LETS_ITS_SHEETS_GO_UNDER_THE_FIGHT__), holds them back before
   FIRST PLAY (__FIRST_PLAY_IS_LIGHT__) and decodes them off the frame. The cart is a plain picture nobody lets go. Each frame his sheet
   was not in, the draw skipped him without a word and drew the cart anyway. MEASURED (late save, phone upright, the sheets held 3 s on the
   wire like a phone's): back on the map after a fight, 11 frames of 13 over 4.4 s showed the cart with nobody at it, his leader
   'waiting' (not drawn) for the first 2.4 s, the cart rolling on its own. On his phone (slower wire, slower decode, a fight every few
   minutes) that is every return to the map.
2. THE MAN AT THE HANDLES DISSOLVED WHILE HIS CART STAYED SOLID. Every one of his party is drawn in depth with the city against ONE ground
   point, his leader's, each piece cut on its own. The pusher and his cart walk a cart's length behind (66 px at the default zoom on the
   phone, three or four blocks of the map), and a man is tall where a cart is low, so a house standing in front of his chest took his
   body away a pixel at a time (the facade's stripes through him; on a phone, where the outline is decided on the box, his outline in the
   ring's colour) while the cart beside him was not touched. Looked at on the phone upright from his late save: E and NE at the default
   zoom (records/cart_two/the_man_at_the_handles_E_was_and_is.webp, left). That is a ghost pushing a cart, on a still frame.

Not the cause, measured: every look a hire can carry is on a map sheet (55 of 55 fight people on rig_mix); the walk's frames exist for
all 8 facings; the pusher was chosen right (the lowest in the line, never the main man while a recruit can).

## 2. The fix (slices/BOHEMIA_CITY_WORLD.html, __A_CART_IS_NEVER_PUSHED_BY_NOBODY__)

- THE CART WAITS FOR ITS MEN. mapCartDraw draws the cart only when every man the camp says is at its handles has his picture on the glass
  this frame (his set in, any look of his through mapLookSet; the frame he is drawn with still live on its sheet, mapCartManLive), and
  alone, when HIS body is drawn. Otherwise nothing of the cart this frame; it appears once, with them (screen law 15). MAP_DREW.cart says
  drawn:false and who it waits for.
- A DEAD SHEET NEVER STRANDS IT. mapCartPushers leaves out a man whose picture will never come (his sheet failed for good): the next man
  takes the handles. The pace stays the whole line's (MAP_CART.pp).
- ONE THING IN DEPTH, WHOLE OR NOT AT ALL. mapCartAsOne draws the cart and its men in one pass on their own ground (the middle of the
  cart's length, mapCartGround). It reads first how much of the men stands behind what is painted in front of that ground: under half,
  the cart and the men are drawn whole; half or more, they go behind it together, one cut and one outline over men and cart
  (mapDepthBlit passes the pieces inside straight through, MAP_DEPTH.one). Never a man nibbled away beside a solid cart.
- THE CAMP'S FILE THE SAME. Each follower and the cart he pushes (__THE_STAFF_PUSH_A_CART__) is one thing in depth on his own ground, and
  neither is drawn unless his picture is live.
- The old ways, for the gate's planted reds and a before picture: window.__CART_DRAWN_ALONE, window.__CART_PARTS_APART.

Unchanged: who pushes (engine/bohemia_camp.js pushers), the carts' pictures (CART ONE's stash_carts, STAFF 2's staff_carts), the men's
size (the party's MAP_CREW_K.body at every zoom), their facing (the party's, all 8) and their step (the glide's stride, out of step by
man), the pace (too few hands, slower).

## 3. Seen, after (the same tool, the pictures in records/cart_two/)

| where | what | ghost frames |
|---|---|---|
| phone upright 390x844, late save, shopping cart | 48 pictures (8 facings x 3 zooms x stand/walk) + 13 of the fight's round trip | 0 of 61 (was 11) |
| phone sideways 844x390, late save, shopping cart | the same | 0 of 61 |
| laptop 1920x1080, late save, pickup bed (2 men) | the same | 0 of 61 |
| phone upright, late save, dead car (4 men on the ropes) | 48 pictures | 0 of 48 |
| phone upright, a fresh lone start (the Lone Wolf pushes) | 48 pictures + 13 of the round trip (he waits, the cart waits) | 0 of 61 |
| phone upright, late save, three followers hired | the camp's file, 5 facings: 3 carts, 3 men, each drawn as one | 0 |

Looked at by eye: the man at the handles stands solid at all 8 facings on all three glasses (he was striped through at E and N); the
pickup bed's two men and the dead car's four stand on the bar and the ropes; the Lone Wolf pushes his own cart; a whole party behind a
tower goes behind it together, men and cart as one outline. In the round trip the cart is simply not there for the second the men are not,
then comes with them.

## 4. The gate: A CART IS NEVER PUSHED BY NOBODY (gates/a_cart_is_never_pushed_by_nobody_gate.js, 10/0)

C1 every facing, every zoom, standing and walking (48 pictures, the pixel test: men px 2,013 to 3,596 on the 3x phone); C2 the pickup
bed, trailer and dead car with 2, 3, 4 men at all 8 facings; C3 a fight's round trip the iPhone's way, 3 s on the wire: 9 frames waited,
0 ghosts, back with its man; C4 one thing in depth, whole or not at all (the man's pixels the same with the city's depth on as off at
all 8 facings; shares S 0.03 to N 0.31); C5 alone, the main man pushes, and with his body held back the cart waits; C6 nothing threw.
PLANTED REDS, each through the same check and each red: the man taken off the glass (C1, px 0 at S E N W); __CART_DRAWN_ALONE in the
round trip (10 ghost frames of 11) and alone (the cart rolls while he waits); __CART_PARTS_APART (E 1,679 of 2,746 px: the man nibbled).

Other gates that read this code, run on this tree: THE BAG STARTS AT BATTLE BROTHERS' SIZE (CART ONE) 12/0 with its six node plants and
its map plants caught; ONCE, EVERYWHERE 12/0 (the map walking and camped at 8 zooms: each of the camp's people once, the cart's men
counted once though the one-thing draw may paint them twice); THE STAFF PUSH A CART 20/1: C13 THE HALL SAYS THE CART is red and NOT
MINE: it is a text check over slices/BOHEMIA_SETTLEMENT_SCREEN.html alone (the hall's held finger, r.dataset.tip, no longer carries
the cart line), a file this build does not touch; its C11 (the map draws the camp's carts) and C17 green.

## 5. Proof line

Eyes: node tools/bohemia_cart_two_eyes.js <profile> <outdir> [late|lone] [cartLevel] [slowMs] (CART_TWO_OLD=1 draws the old way).
Gate: node gates/a_cart_is_never_pushed_by_nobody_gate.js [--profile ...].

## 6. NEXT (named, not done)

- A whole party behind a tower is shown as the party's ring-coloured outline (__YOU_WALK_BEHIND_IT__, the coordinator's default, his to
  kill); with the cart that outline is now men and cart together. If he calls that a ghost too, the switch is MAP_DEPTH.ghost, not this.
- The dead car's four rope men stand in front of the party at S (CART ONE's slots): crowded at the default zoom on the phone; a tighter
  rope line is CART ONE's NEXT, not this bug.
