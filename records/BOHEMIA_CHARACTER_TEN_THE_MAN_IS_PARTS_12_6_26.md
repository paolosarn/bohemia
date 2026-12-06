# CHARACTER TEN -- THE MAN IS PARTS (12/6/26, VAMILY rule 518)

HIS WORDS (12/6): 'Also, the character customization is bullshit and dog shit. It's terrible.'
The coordinator's brief: records/BOHEMIA_PAOLO_THE_CHARACTER_MAKER_IS_DOG_SHIT_12_6_26.md; rule 518 (a) to (f).

## 1. THE ROOT, MEASURED BEFORE
- engine/bohemia_main_man.js (RUN THREE 10/26) was a picker of 45 men rendered whole: a tap showed 'the whole man nearest the one on
  show who wears it', a double tap kept it and dimmed every tile no whole man wore with it. Every 'choice' was a stranger's body.
- Every tile was the barber's own man (one face, his skin) wearing the part: the picture never showed HIM.
- Its own record said why: 'there is no renderer in the game... a part can not be painted onto a body that does not carry it.'
- NOT DONE since 10/26: free skin and hair colours, the builds, the face dials.

## 2. THE FIX AT THE SOURCE: ONE BODY, EVERY PART A LAYER, PUT TOGETHER IN THE GAME
- tools/bohemia_character_the_kit.py builds the main man's own model (PORTRAIT's crew YOU: his body, his black leather jacket over
  a black longsleeve) and, through the barber's own build() with its CUTS entry pointed at YOU's body in memory (the barber's
  file never edited), every part on his skull: his own hair, the 33 cuts the book does not hold back, 11 beards (the stubble on
  the head itself), 5 marks (the brow, cheek and lip scars on the head itself, the stitched gash and the cheek burn as pieces).
  Three marks build nothing on this skull (BROKEN NOSE, CAULIFLOWER EAR, CLOUDED EYE: FACES 1 makes them only on the barber's man)
  and are left out, named.
- COMBAT's poses and ANIMATION's breathing idle are bones only, so the small base is posed once and every part, skinned to the
  same bones, moves with it. Each render worker gets its own small model (the posed base, his own hair for the framing, its share
  of the parts): the merged 54-part model was 570 MB and the poses tool alone took 5.6 GB on it.
- DIRECTION's master rig renders it, unedited on disk, patched in memory the way COMBAT and RUN TWO patch it:
  (a) ONE RENDER CALL, EVERY LAYER: the base (every part hidden), two masks (SKIN: the base with every cloth a holdout; BUZZ: the
      scalp's buzz, PORTRAIT's bare head is a buzz cut in the hair's colour), then each part alone with the base as a holdout, so a
      hand in front of the face cuts the hair, the head hides the back of the hair, and every layer lands on the same pixels;
  (b) a part drawn on the head itself (the stubble, the scars) brings its own head with every other material a holdout, and the
      base's head is hidden for it (measured: the two coincident skins z-fought into a noisy half-transparent head);
  (c) YOU'S FRAMING: the box and the ground are read off the base plus HIS OWN HAIR, the exact model the fight's YOU was
      rendered from; measured at pack: the base plus his own hair in the fight's YOU stand cells overlaps 0.9997 at shift 0, 0
      (the pack's REGISTER), so YOU's gun sheet sits in the made man's hands;
  (d) THE HEAD HOLDS AS ONE: the rig's hold (a part that would move under half a pixel keeps its drawn pose) is decided by the
      base's head for the head and every part on it, so a cut never slides a fraction of a pixel off the skull, and four workers
      that each render a few parts hold the same keys;
  (e) ANIMATION's cigarette and breath are hidden outside the idle (measured: the fight's clips never key their bones, so the
      cigarette floated by every fight frame's head).
- The frames: the eight stills, the fight's eight columns (stand, walk 6, aim 3, swing 3, hit 2, fall 3, carry, carry-walk 6) in
  eight facings, the head at portrait size (three turns) and its four speaking mouths; then ANIMATION's breathing idle (29 poses in
  eight facings) in its own run.
- The pack (python3): one box over every layer, the base's alpha carrying the masks (255 cloth and eyes, 254 skin, 253 buzz), each
  layer cut to what is drawn and shelf-packed into a small sheet with its table, quantized the fight's way (64 colours a body
  sheet, 96 to 160 the faces, no dither, lossless), and one sheet of every part's front face for the maker's tiles.

## 3. COLOUR BY TINT AT RUN TIME (518(b))
The guide's surfaces are diffuse only (roughness 1, specular 0), so a pixel is paint times light: another paint is the same pixel
times new over old, per channel, in linear light. The hair is rendered in one neutral grey (tape_grey 2), the skin in YOU's own
(skin_light 3); engine/bohemia_man_kit.js builds a lookup a channel and multiplies. Ten skins (the barber's book's census tones,
light to dark) and nine hair colours (the book's eight and YOU's platinum). BALD shaves the buzz to his skin a shade under it.

## 4. THE GAME PUTS HIM TOGETHER (engine/bohemia_man_kit.js)
- The made man is the look 'main' (bohemia.main.v1: look, name, parts). Every screen that draws a man by his look asks one module:
  BohemiaCrewFaces (his talking face, rest and the four mouths at 64 and 128, handed as addresses), BohemiaIdles (his idle in the
  shape a look's file has), BohemiaRigBodies (his eight stills and where his feet are), BohemiaSheets and the fight's own reader
  (his fight sheet: YOU's 25 columns by 8 facings in YOU's cell, as an atlas and table, a bitmap of its own for every screen that
  asks, so a screen that lets its sheets go never closes the next one's), the fight's look table and its face strip, the town's
  lead (its rig index taught his look), and the map's lead (BOHEMIA_RIG_YOU's format, cut from his own cells the way RUN cuts YOU).
- A page with no made man asks the kit for nothing. The first ask on a page with one loads his parts (about 1 MB) and makes every
  sheet in 150 to 300 ms (measured in Chromium); the pixels of the parts are let go once his sheets are made.
- Hooks, each one line in its owner: engine/bohemia_crew_faces.js has/src, engine/bohemia_idles.js look_/sheet,
  engine/bohemia_rig_bodies.js has/src/image/standing, slices/bohemia_sheets.js load, slices/BOHEMIA_FIGHT.html (the look table, the
  packed loader, the face cell), slices/BOHEMIA_SETTLEMENT_SCREEN.html (the lead's rig index), slices/BOHEMIA_CITY_WORLD.html
  (mapYouSet). The kit script is on the city, fight, town and crew pages.

## 5. THE CHAIR, REMADE (engine/bohemia_main_man.js)
- THE MIRROR, big: the man himself at the biggest whole number of screen pixels that fits (3 on a phone, 4 on a computer), his own
  breathing idle (ANIMATION's timeline), his face from the same parts as an inset. He turns by himself once when the lamp comes
  on, an eighth every two beats; a drag turns him, a tap turns him, the arrows turn him.
- ONE ROW AT A TIME, five tabs: SKIN, HAIR, COLOUR, BEARD, MARK. Every tile is HIS OWN FACE wearing that choice in his colours
  (never the barber's man, never a swatch), all on the glass at once at the biggest size that fits (52 px on a phone for the 36 cuts,
  bigger for the shorter rows), nothing scrolls. ONE TAP PUTS IT ON: the mirror changes at once, the tile lights, the line under
  the tiles says what he wears. Nothing pops up, nothing asks.
- THE DICE: a whole man in one tap.
- NAME and GO at the thumb; GO with nothing changed keeps the origin's own man ('you'), as before.
- THE BARBER IS THE SAME SCREEN (518(d)): the town barber's 'The mirror' opens it on the man he is, with DONE.
- Dead and gone with the picker: the 45-man pool, the dim tiles, the double tap to keep, the BUILD row's stand-ins.

## 6. PROOF
- gates/the_man_is_parts_gate.js THE MAN IS PARTS (new): P1 the kit whole; P2 every cut, beard and mark and 24 dice men composed
  into every sheet; P3 his own man is the fight's YOU in all eight stand cells; P4 colour is tint only; P5 a part changes his head,
  never his body; P6 small, and nothing asked without a made man; P7 the legs proven by three plants.
- gates/make_your_main_guy_gate.js re-aimed (M2 one tap puts it on, the dice; M3 the made man is 'main' everywhere).
- gates/the_barbers_door_gate.js re-aimed to 518(d).

## 7. NOT DONE, SAID
- CLOTHES as parts (518(a) names them): he wears YOU's jacket; the barber's 80 tops and 74 coats are whole-body garments that need
  a body per garment through this same chain (next round: a few outfits first, the same layers).
- FACE SHAPES (the book's 21) change the head mesh, so each is a base of its own; the face pieces (masks, shades) are layers that
  fit this chain as they are; BUILDS (lean, broad) are bases of their own.
- His town work, his melee swings, his holds and the march acts are YOU's sheets the kit does not render yet; on those screens the
  made man stands in his idle or his still, as any man without those pictures does.
- The three marks FACES 1 builds only on the barber's man.

[bb Battle Brothers never lets you make your man: you pick an origin, a name and a banner. Ours seats him in the barber's chair,
and every part he picks is laid on his own body.]
[analog horror: the barber cuts by lamplight in a dead town; the mirror's crack runs through whoever you say you were.]
