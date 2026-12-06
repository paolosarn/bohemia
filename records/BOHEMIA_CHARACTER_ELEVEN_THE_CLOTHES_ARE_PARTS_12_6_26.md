# CHARACTER ELEVEN -- THE CLOTHES ARE PARTS, AND THE THREE MARKS (12/6/26, VAMILY rule 518 (a)(c)(e))

HIS WORDS (12/6, rule 518): 'the character customization is bullshit and dog shit. It's terrible.'
THE RESEARCH AND THE DESIGN, written first (rule 556): records/BOHEMIA_CHARACTER_ELEVEN_THE_MAKER_PLAYERS_LOVE_RESEARCH_12_6_26.md.

## 1. THE ROOT, MEASURED BEFORE
- CHARACTER TEN's maker changed only his head: five rows (skin, cut, hair colour, beard, mark). Measured on its kit, the front
  still: the man is 1,887 drawn pixels and 1,406 of them (74%) are a jacket and trousers nobody could change. The research's
  worst complaint about bad makers, word for word: 'everything is pre-made and you can only change your hair and beard'.
- There was no way back from a tap or a dice.
- Three marks of the book's eight were never on him: FACES 1 draws the broken nose and the cauliflower ear by moving the
  head's own vertices and the clouded eye by recolouring the eyes, and the kit's merge kept only a part's new meshes, its
  scar or its stubble. MEASURED: the broken nose's head is 53,102 vertices against the base's 66,648 (the glTF splits at
  different seams), so no index match could ever find what moved.

## 2. THE CLOTHES ARE PARTS (518(a))
- THE RAIL is a data file a modder edits: records/target/character/BOHEMIA_THE_MAKERS_RAIL.json. Five outfits: his own
  LEATHER JACKET (the kit's base), a LONG COAT (the one long coat: TRENCHCOATS ARE FOR BADASSES, the company's killer may;
  TRENCHCOAT GATE 12/0), a WORK SHIRT, a BONE TEE and a TANK TOP (his arms show, so the skin he picks shows on the road).
  Colours muted, from the palette's world, no rainbow on a person.
- EACH OUTFIT IS A BASE OF ITS OWN through the same chain (tools/bohemia_character_the_kit.py outfits): CHARACTER's body
  tool builds it on HIS body (PORTRAIT's crew_body, a crew entry in memory; the body dials all 0, so his head, his hands and
  his feet are where YOU's are), the barber's build puts PORTRAIT's head on it with a buzz, COMBAT's and ANIMATION's tools pose
  it, the master rig renders the base and its two masks (skin, buzz) in the fight's frames, the face's, and ANIMATION's idle.
- THE FRAME IS YOU'S BY CONSTRUCTION: YOU's own posed base rides beside the outfit (kit_frame__) with his own hair, the master
  rig reads the frame off them and drops them before a pixel is drawn. CHECKED at pack: every outfit run has the kit's render
  size (210) and ground (105, 154.02) or the pack refuses it. So every cut, beard and mark lies on any outfit the same way,
  and YOU's gun sheet still sits in his hands.
- THE HAIR OVER THE COLLAR: every hair layer was rendered with YOU's jacket as the holdout; on a thinner top the band between
  the top's shoulder and the jacket's is about 1.6 pixels at the render (the coat's 1.4 cm at 57 px a metre). Looked at on
  the bone tee in four turns (front, three-quarter, side, back): it reads clean at the game's size.
- IN THE GAME (engine/bohemia_man_kit.js): baseOf(parts) picks the outfit's base; a made man loads only the outfit he wears.
  kit.rail holds every outfit's front still, so a CLOTHES tile is drawn from one small sheet plus the parts he already wears.

## 3. THE THREE MARKS (518(a), 'let the ugly in')
- The kit's merge now keeps a part DRAWN ON the base's own pieces (the head, the eyes) where it differs from the base: a
  material of the part's own kind (scar, stubble, bruise, milk) or the faces it MOVED (a vertex further than half a millimetre
  off the base's own surface, read by a nearest-surface test, not by index). The render hides only the base piece the part
  brings its own copy of (the eyes for the clouded eye, never the head that must still hide the back eye).
- Kept, measured: the broken nose 436 moved vertices, 273 faces; the cauliflower ear its bruised ear; the clouded eye its milk.
- The clouded eye's tint is 'none' (its milk is the eye's, never his skin's).

## 4. THE CHAIR (engine/bohemia_main_man.js)
- CLOTHES is the first tab and the chair opens on it (the research: three quarters of him on the road is his clothes; Battle
  Brothers' paper doll). Six tabs fit a phone: CLOTHES SKIN HAIR COLOUR BEARD MARK.
- A CLOTHES tile is HIM, whole, standing, facing us, in that outfit, with his own head, skin and hair: one tap and the mirror
  wears it.
- UNDO (the research's 'undo and recover'): every tap and every dice keeps what he had; UNDO puts it back, as many steps as
  he likes; dimmed with nothing to put back.
- THE DICE rolls the clothes too (drawn last, so a seed still rolls the head it always did).
- THE LINE says it in whole words: 'LONG COAT · TAN SKIN · TEMPLE TAPER · BLACK HAIR · FULL BEARD'; 'NO BEARD' and 'NO MARK'
  replace 'CLEAN'; his own hair is 'HIS OWN CUT'. The barber's line is whole English (rule 552): 'Tap what you want and I will
  do it. Roll the dice if you want me to choose.'

## 5. PROOF (on this tree, before the push)
- THE KIT: 7.57 MB (5.56 before; the kit's own budget is 8, rule 512); each outfit 472 to 545 KB; one made man still loads
  0.65 MB (only the outfit he wears). Nothing fell outside the kit's boxes (lost_outside_the_boxes: {}). The broken nose is 283
  body frames and 7 face frames, the ear 281 and 6, the clouded eye 7 face frames (one pixel at 112, nothing to draw there).
- gates/the_man_is_parts_gate.js THE MAN IS PARTS 18/0 (was 13/0): P8 five outfits each a whole man in every sheet (fight 200
  of 200 cells drawn each), each changes 1,608 to 1,905 pixels of his front from 13% down (his head kept), each stands on the
  jacket's rows (feet 0, top 0); plant: an outfit on the jacket's own sheets reads 0. P9 the broken nose 502, the ear 222, the
  eye 22 face pixels changed at 128, nothing below his jaw, the eye untinted.
- gates/the_maker_players_love_gate.js THE MAKER PLAYERS LOVE 18/0 (new), at 390 x 844 (touch) and 1366 x 768 (a mouse):
  CLOTHES first, five whole men; one tap on LONG COAT changes 1,835 pixels of his front from 14% down; UNDO back to the jacket,
  the dice and UNDO give back every part, UNDO dimmed and dead with nothing to undo (plant); six tabs, every tile and button
  on the glass, none over another, none cut, none under 44 px (plant: a tile laid over another is caught); 92 words, none in
  code; the three marks' tiles drawn.
- THE BARBER'S DOOR 8/0 (re-aimed: the chair opens on CLOTHES, a real tap on HAIR first). MAKE YOUR MAIN GUY 13/2: M2 now taps
  HAIR first and dresses him too (both origins green); the two reds are main's own, the same on clean main 1b34515c7+:
  M4 (the truck's crew screen hands over no man) and M3 on the computer (the crew screen's text does not carry his name,
  'named: false'; UI TEN owns that screen this round). TRENCHCOAT GATE 12/0 (the rail's one long coat).
- Looked at as a stranger (the screenshots behind the VOTE card): on a phone the mirror keeps most of the glass and the five
  outfits stand on one line; on a laptop they stand big on one line beside the mirror, each drawn at whole pixels.

## 5b. PLAYED ON THE REAL DEMO AFTER THE SHIP: HIS FIGURE ON THE CREW SCREEN WAS AN EMPTY BOX (a second build)
- MEASURED (a stranger's new game, the Faithful on a phone, the crew screen in the town): the made man's figure between his
  slots was a dark empty box and his card at the top an empty square. THE CAUSE, in this lane's hooks: the crew screen asks
  BohemiaRigBodies.has('main') once, as it opens, before the kit has composed his sheets on that page (about a second); has()
  said no, so the screen made a face box instead of a figure and never asked again; BohemiaCrewFaces.draw('main') the same.
- THE FIX AT THE ROOT (engine/bohemia_rig_bodies.js, engine/bohemia_crew_faces.js): the made man is HERE the moment he is on the
  record; image() and draw() hand his picture over the moment it is composed (BohemiaManKit.whenReady). No screen changed.
- PROOF: before, no figure canvas for 'main' at all; after, his figure holds 2,322 pixels within six seconds (the Faithful,
  a phone) and wears his gear (the Lone Wolf, a laptop). MAKE YOUR MAIN GUY's M3 now asks for it (his figure's pixels).

## 6. NOT DONE, MEASURED, SAID
- FACE SHAPES: all 20 of the book's shapes move the hairline (FACE LENGTH, FOREHEAD, CRANIUM) AND the jawline (JAW, CHIN,
  CHEEKS, MOUTH WIDTH); not one leaves either alone. Every cut, beard and mark is fitted to YOU's skull, so a shape needs its
  own layers. The cheapest honest version: the face frames only (7 a layer, about 400 renders a shape, 3 minutes on four
  cores) and about 1 MB a shape, the body keeping his own head (a face shape is about one pixel at 112). Twenty shapes is
  20 MB against the kit's 8 MB budget, so it waits on the kit loading only the shape he wears (as an outfit does).
- BODY BUILDS: the body tool's shoulders dial moves the arms' skin about 3 cm off the bones the fight's guns are drawn at
  (1.8 pixels at the render's 57 px a metre: the gun floats off the hand); belly and hips keep the hands but every build doubles the outfits
  (5 outfits x 3 builds = 15 bases). Next: the guns cut per build, or a build as its own look in the fight's gun sheet.
- HIM AT THE ROAD'S SIZE beside the mirror (research design item 4): not built; the size the fight draws a man at must be
  measured on the real fight first (the person-size law was re-read twice since 9/21), never guessed.
- EYES' THE FOURTEEN EYES FOUND, leg F528, reads the old chair's '.strip' rows (gone since CHARACTER TEN): red on main
  before this round; EYES re-aims it to the six tabs.

[bb Battle Brothers' brother is his gear: the paper doll on his page and the sprite on the board change the moment a coat goes on. Ours puts the coat on the man you made, in the chair, before the road.]
[analog horror: the rail behind the barber's chair holds what the last men left; the tee still has another man's creases in it.]
