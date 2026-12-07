# RIG ONE [armour falls]: THE DEAD FALL WITH THEIR ARMOUR ON (12/7/26)

VAMILY rule 578, ask row 1004. Paolo 12/7, his screenshot `records/paolo_screens/BOHEMIA_PAOLO_DEAD_MANS_ARMOUR_FLOATS_12_7_26.jpg`:
**'Look at this bro, when mfs die their armor floats above them, so fucking bad.'**

## s1 His picture

A man lies dead on his side, head to the upper left, feet to the lower right. His vest and his helmet (bloodied) stand upright in the
air above his feet: where his chest and head were when he STOOD. Everything else of him fell.

## s2 Reproduced on the real surface

`tools/bohemia_rig_one_the_dead_fall_with_their_armour_on.js` (the fight's own page, `slices/BOHEMIA_FIGHT.html`, seed 7, his company
each in a police riot helmet and a police vest, four of his men struck dead, one falling each way, the CPU slowed 12x; phone 390 x 844
at 3 and laptop 1366 x 768 at 1). On main `1afbfcc0a` every dead man's helmet and vest stand upright where he stood, at both sizes, in
all four directions: his picture, exactly. `records/target/rig/the_dead_fall_with_their_armour_on/BEFORE.png`.

## s3 The root: four faults, all in the one module that says where a man's pieces sit (`engine/bohemia_wear.js`)

The fight draws a man's helmet and body armour as placeholder pieces laid on his own rig picture, at his head as the module finds it on
the picture's pixels (CHARACTER, rule 272). The fall clip (fall@0 the knees go, fall@1 he goes over, fall@2 he lies) is drawn with the
same call as standing, and the module did not know he was falling.

1. **A picture it could not read wore his pieces where he stood.** On a slow device (two reads over 8 ms) the module reads cells off the
   thread with `createImageBitmap`. The fight's sheets are its own packed atlases (`PackedSheet`, drawn through the fight's own
   `drawImage`), which the browser refuses ("The provided value is not of type..."), so every fight cell first met after the switch
   read as `null` forever. A `null` cell was drawn at `LAST[who]`, **his head's last place standing**. Measured on the fight's page,
   the laptop at 4x: 16 of 38 reads refused. A death is always a new cell. **This is his screenshot.**
2. **The box called a lying man standing.** A cell counted as lying only if its pixels were wider than tall. A man who falls toward or
   away from the glass (S, N, NE: the rig puts him on his back) lies taller than wide on the glass, so his vest and helmet were stood
   upright on whatever row the head finder took for a head (for the N fall: his feet). Measured: fall@2 read 'standing' for S, NE and
   N; fall@1 for S, SE and SW.
3. **The middle of the fall had no rule at all.** fall@1 (he goes over) drew the upright pieces on a tilted body.
4. **A man lying across the glass lost his vest.** The lying branch drew only the helmet, knocked off beside him; "the fall has no
   layer" for the body piece.

## s4 How Battle Brothers does it [bb]

Every worn piece has its own corpse picture, drawn on the corpse in the corpse's pose: an armour and a helmet each carry a corpse sprite
under the body's (recalled from its item scripts, `SpriteCorpse`, to be checked in the library: the library's `GROK_ASK_116` names
corpses and dropped gear but not the sprite layers). Its corpses always lie across the screen (it only draws left and right).

## s5 The fix, at the root (rule 495)

**The screen says the pose, the module lays the pieces along the body.** `engine/bohemia_wear.js`:

- `BohemiaWear.on(..., o.lie)`: `o.lie` (0..7) says the man is FALLING OR LYING and which way his head lies on the glass. Then
  `onLying` reads **his line** off the cell's own pixels (`lineOf`: the middle of his pixels, the long axis of their spread, his length
  along it, the middle of the pixels within a head of each end), takes the end that lies the way his head lies, and lays **both** his
  body piece and his helmet from there exactly as they hang from his head's middle when he stands: turned so a piece's up runs from his
  body to his head, shortened along it by how short he lies on the glass against standing (a man lying away from the camera is
  foreshortened by its 45 degrees), at his own head's size. Every key of the fall and after.
- **Never his standing place for a fallen man.** A cell not read yet uses his line a key ago; his first key down is read at once
  (`cellRead(..., atOnce)`), whatever the budget, so it never goes bare; no line, nothing drawn.
- **A picture the browser refuses is read on the thread** (`per['#here']`), once a cell, kept like every read, never `null`. Timed:
  0.2 ms a read at 1x (`readsOffThread().hereMs`).
- Switches: `BohemiaWear.offThread` (the slow device's way from the first read, a checker's), `BohemiaWear.lieOff` (the old way, the
  gate's plant). `BohemiaWear.line` exported.

`slices/BOHEMIA_FIGHT.html` (glue only, in the `__THE_ARMOUR_HE_WEARS_SHOWS__` block and the two draws that call it):

- `wearLie(v, p, L)`: from the fall's second key, his head lies at his facing + 4 (the rig puts him on his back, head away from the man
  he faced; `__THE_CRAWL__` says the same: it faces the fall + 4). `blitManNow` passes it on the cell.
- `wearWarm(v, W)`: his fall's lines read while he stands, once a facing (off the thread on a slow device), so the first key he goes
  over in finds them read.
- `WEAR_GLASS` carries `save / restore / translate / rotate / scale` on the fight's glass (the man cache records them).
- `crawlDraw` (struck down, he lives and drags himself): he crawls in what he wore, face down, head first the way he crawls.

No patch block added, no hook line added (the ratchet: FIGHT 28 blocks, 469 hooks, as main).

## s6 The gate on the real surface: `gates/the_dead_fall_with_their_armour_on_gate.js` (THE DEAD FALL WITH THEIR ARMOUR ON)

Measured on the glass, never on the module's word: the frame drawn twice at one frozen instant, his pieces on and off (the fight's
`wearOver` stood down for him alone); the pixels that change are what he wears (A). His body (B) is his own cell drawn alone where the
fight lays it (his rig sheet, his key, his feet on his tile). His whole man left out once more tells where he shows (a house in front).

- ON HIM: A on B (grown two pixels) as much as standing, 85% always enough, 60% never; 97% of A within a helmet's dome of his outline.
- NOT ABOVE: A's top not above B's top by more than a helmet's dome over a skull.
- NOT UPRIGHT: a man lying flat (his long way within 25 degrees of level): A no taller than 1.3 times its width.
- HEAD END: A's middle toward his head from B's middle (four of his pixels' slack).
- WITH HIM: A is there (a quarter of what he wore standing).

Legs, phone and laptop: F1 the eight ways he falls (fall@1, fall@2, lying), F2 the same on the slow device, F3 a real fight (seed 7 on
AUTO, the rules' own deaths, theirs dressed as champions are seen dressed), F4 the crawl, F5 nothing threw; PLANTED: the old way
(`lieOff`) is caught (39 findings on the phone: pieces off him, above him, on his feet end).

**20 passed, 0 failed** (phone and laptop). The phone's worst: on him 87%, above 8 px, toward his head -1.8 px (a man curled small at
fall@1 is nearly all chest); lying: on him 87%, as tall as wide 0.38, toward his head 21 px. Slow device: 34 pictures refused and read
here, 0.2 ms each.

## s7 The pictures (rule 565(d))

- BEFORE (main `1afbfcc0a`): `records/target/rig/the_dead_fall_with_their_armour_on/BEFORE.png`
- AFTER: `records/target/rig/the_dead_fall_with_their_armour_on/AFTER.png`
- The VOTE card, before left and after right, phone then laptop: `records/target/RIG_ONE_THE_DEAD_FALL_WITH_THEIR_ARMOUR_ON_12_7.webp`
  (VOTE id `rig1-the-dead-fall-with-their-armour-on-12-7`)

## s8 Analog horror line

A dead man is a dead man in what he wore: the vest with his blood on it lies on his chest, the helmet on his head, the way the body
fell. No piece of him hangs in the air like a costume on a stand; nothing is cleaned up, nothing is posed.

## s9 Routed (not built here)

- **ANIMATION**: a man who falls toward or away from the glass lies foreshortened and reads short and upright on the glass (his rig's
  fall@2 for S and N); his armour now lies along him, so it reads the same. Battle Brothers' corpses always lie across the screen. A
  fall that turns him a little sideways would read as lying at a glance. The drawing of his armour follows whatever the fall draws.
- **CHARACTER**: the 'drop' cells (the helmet knocked off beside him) are no longer drawn in the fight (rule 578(b): everything he wears
  falls with him). The other screens (the map, the camp, the town) pass no `o.lie` and are as before.
- **PLUMBER**: the slow device now reads a refused fight picture on the thread (0.2 ms each at 1x, 116 to 200 ms over 28 to 36 reads at
  12x); a measured cost, once a cell a session.
