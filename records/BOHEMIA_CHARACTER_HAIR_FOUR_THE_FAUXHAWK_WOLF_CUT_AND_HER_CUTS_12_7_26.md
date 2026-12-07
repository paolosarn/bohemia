# CHARACTER HAIR FOUR -- THE FAUXHAWK WOLF CUT AND HER CUTS (12/7/26, VAMILY rules 595 and 596; ask rows 1034, 1035, 1036)

HIS WORDS (12/7): 'Bro, I need a fauxhawk shag wolf cut immediately in this bitch' (rule 595). 'do research on emo side part
for girls and stuff... I need all my fiance's hairstyles. There's one like that, you got bangs too and shit' (rule 596).
THE RESEARCH, written and pushed first (rule 556): records/BOHEMIA_CHARACTER_HAIR_FOUR_RESEARCH_12_7_26.md (1b2d4bacf).
TAB: RUN (any town's barber: Sit in the chair, The mirror, HAIR; or NEW GAME's chair: HAIR). VOTE: one card per cut, its
takes on it (character-hair-four-<cut>-12-7). Never a person's likeness: these are cuts (596(c)).
SHIPPED IN TWO (rule 461(c), each cut the moment it is whole): BUILD 12/7n THE FAUXHAWK WOLF CUT (465a68bdb, da0fa257d; his
'immediately': the whole kit's motion for one cut is 464 frames, so it went first with every core), then BUILD 12/7o HER CUTS:
THE EMO SIDE PART AND THREE MORE (b5fc5535c).

## 1. WHAT IS NEW, FIVE CUTS AND SIX TAKES (tools/bohemia_character_hair_four.py)
Sculpted in 3D on PORTRAIT's starred head by the barber's own build(), HAIR 1's method and HAIR 2's and 3's hands, plus one new
hand, THE BLADE (a lock told which way its thin side faces): a lens faces out from the head's axis, which on top of the head
is up, so a row of lenses there is a row of flat plates, and a row of plates seen from the front is the dead mohawk's
rectangle. The fauxhawk's pieces are thin ACROSS the head; the emo bangs lie FLAT on the head and the face.
- FAUXHAWK WOLF CUT (595, first): the sides KEPT (a 6 to 8 mm clumped shell combed back toward the middle, scissor layers over
  the ears to the lobe, flicked out), the middle strip a ridge of pointed blades pushed up and forward and pinched to the middle,
  tallest over the front of the top (about 0.118 m of clay on the barber's scale), lower to the crown; the back to the collar
  in a choppy V. Takes: A THE PEAK (worn), B THE LOW RIDGE (lower, wider, messier), C THE SHAG (sides and back longer).
- EMO SIDE PART (596, first of hers): the part two thirds of the way to the left ear; nine bang locks rooted along it, swept
  across the forehead and down over the right eye to the cheek; straight to the shoulders, point-cut tips; the crown flat.
  Takes: A TO THE SHOULDERS (worn), B PAST THE SHOULDERS (the bang to the jaw, razor steps).
- SIDE SWOOP: short and choppy at the back and the sides (the nape, the tops of the ears) with the same long fringe swooped
  over one eye to the cheekbone. Takes: A (worn), B the swoop to the jaw.
- SCENE CHOP: the bang, the crown cut short and stacked so it stands, razor layers stepping down past the shoulders. Takes:
  A (worn), B the crown higher over a shorter fall.
- STRAIGHT CURTAIN: long and straight to the chest, pieces in two depths, a heavy blunt fringe at the brows. Takes: A (worn),
  B the fringe to the lashes, the curtain to the collarbone.

## 2. HOW THEY WERE LOOKED AT BEFORE THEY WENT IN (all eight facings, at 1:1 and up close)
Cycle 1 (the fauxhawk): at the game's own size (a head about 21 px) the ridge did not read; the outline was a shaggy mop and
the back a bowl's even hem. Cycle 2: the ridge taller (peak 0.080 -> 0.118), the sides hugging the head, the strip's own shell
thicker, so the outline is a peak on a round; the back's ends at their own lengths in a V. Cycle 3: the ridge's pieces leaned
in to one fin (up close they read as loose quills). From then: S a peak over the forehead, SE/SW the crest leaning forward,
E/W the crest's profile rising from the hairline and stepping down to the crown, the back layers BEHIND the head, N/NE/NW a
point on top and a choppy V at the collar.
Her cuts, cycle 1: the bang locks were lenses, so where they crossed the top of the head they stood up like fins in every
profile; cycle 2 made them blades lying flat on the head (thin out from the head's centre). The straight curtain read as a
hood; its pieces were narrowed, set at two depths and its hem cut by hand.

## 3. IN THE GAME: THE BARBER, THE CHAIR, THE PORTRAIT (the maker's kit, slices/man_kit)
- Each cut is a LAYER on the made man (CHARACTER TEN's kit), built by the barber's build() on YOU's own skull in the kit's
  grey and rendered on the kit's own base: tools/bohemia_character_the_kit.py `hair` (the stills and face for every cut and
  take first, then the fight's eight clips and ANIMATION's breathing idle for the five cuts), `pack-hair` into the kit as it
  is (no re-pack of the 33 cuts, 11 beards, 8 marks or five outfits already in it).
- THE FRAME, PROVED: a layers-only run renders no base, so it writes no frame of its own; `verify` renders a cut already in the
  kit (SHAG) by this same chain and compares it with the kit's own pixels: 1.000 in seven turns, 0.998 in the eighth, at shift
  0, 0. Every new layer lies where the kit's own do.
- THE FACE BOX GREW UP 7 px (the fauxhawk's ridge stood over the box every face had been cut to; 419 face pixels would have
  been cut off its portrait): `grow_face_box` moves every face cell already in the kit (the base's, the five outfits', every
  layer's, the tiles') down by the same 7 px in the box's coordinates, so nothing already on screen moves.
- THE ROW: the new cuts stand first in the HAIR row, right after his own cut (his 'immediately': the first tiles he sees).
- MEASURED, THE FAUXHAWK IN THE KIT: 440 body frames (the eight stills, the fight's eight clips, the idle's 29 poses, each in
  eight turns) and 7 face frames, none missing; the kit 7.60 -> 7.76 MB (the gate's 8). 4 of the 440 frames (a walk key and a
  carry-walk key at NW, a swing key at N, a fall key at S) lose 1 to 4 px of the ridge's tip over the kit's body box (40 px in
  all); the fight draws a man inside YOU's own cell (COMBAT's, 144 x 161), whose top sits 2 px under that box, so growing the
  kit's box would change nothing the fight shows: left, and named here.
- MEASURED, HER FOUR IN THE KIT: EMO SIDE PART, SIDE SWOOP, SCENE CHOP, STRAIGHT CURTAIN, 440 body frames and 7 face frames
  each, none missing, nothing outside the boxes; the shelf 7.76 -> 8.66 MB. THE MAN IS PARTS P6 re-read the way CHARACTER
  ELEVEN wrote it should be before the shelf grew: one made man under 2 MB, now measured on the HEAVIEST man the shelf can make
  (it was one light man), the whole shelf under 10 MB (was 8); a man loads only what he wears.
- THE ROW: his own, then FAUXHAWK WOLF CUT, EMO SIDE PART, SIDE SWOOP, SCENE CHOP, STRAIGHT CURTAIN, then the 33 before them;
  41 tiles fit a phone's glass (THE MAKER PLAYERS LOVE C4).
- SEEN IN THE REAL GAME, on a phone (390 x 844): a town, the barber, Sit in the chair, The mirror, HAIR: the fauxhawk is the
  fourth tile (after BUZZ, BALD and his own), one tap puts it on, the line under the tiles says FAUXHAWK WOLF CUT, the mirror's
  man and the face beside him wear it: records/target/character/hair_four/IN_THE_GAME_fauxhawk_wolf_cut.webp (front, side, a
  quarter from the back); her four the same way, records/target/character/hair_four/IN_THE_GAME_<cut>.webp (the line names the
  cut and its colour, the mirror's man and his face wear it).
- THE PORTRAIT WEARS THE HAIRCUT THE BODY IS WEARING: the face he talks with is the kit's face frames of the same model (the
  crew card, the talking head), so a cut on his body is on his face, the mouths included.

## 4. THE VOTE (rule 580: a look is his)
One card a cut, its takes as the options, the first take worn meanwhile; the pictures are the game's own compositor on the
made man (tools/bohemia_character_hair_four_card.js over a COPY of the kit holding the takes; the takes never enter the
game's kit); the twin beside each is the nearest cut the barber had before, on the same man (rule 82, three differences);
stage MADE FROM the lane's passed golden (character-the-nine-enemies-their-own-clothes-11-7: the 3D person through the
master rig). Each card's thing is the cut's own three files in slices/man_kit (rule 580(e): it retires itself if they change).

## 5. THE GRAVEYARD (A DEAD SHAPE DOES NOT COME BACK UNDER A NEW NAME), measured on the models
- MOHAWK: the fauxhawk's sides carry hair on every side face (the cap shell over the whole grow line, 6 to 8 mm, plus the
  side layers); the ridge is 60 to 70 separate blades whose tops make a peak front to back and a V across, never a slab.
- MULLET: the back's longest lock ends at the collar (-0.130 of the head's centre at A, -0.150 at C); the sides end at the
  earlobe (-0.030 at A, -0.062 at C); every back lock hangs behind the head (the drape never comes back in).
- SIDE PART / ASH SWEEP / DUSK SHAG / WOLF CUT / FRINGE: 3D on the rig that fixed E/W; the 2D tombstones stay in the alpha,
  dead, and nobody wears them (THE HAIR GRAVEYARD GATE green, unchanged).
- POMPADOUR: no smooth lifted front anywhere; CHIN BOB: the shortest long cut here ends past the shoulders.

## 6. NOT DONE, MEASURED (named, not hidden)
- THE VALLEY'S PEOPLE (595(d), 596(d)): the five cuts are in the barber's book (records/target/character/
  BOHEMIA_THE_BARBERS_BOOK.json, 38 cuts in the roll), so every person RUN TWO rolls from now can draw them; nobody already in
  the valley was re-cut this round. MEASURED why: a rolled person is drawn on four surfaces from four render chains (RUN TWO's
  street renders, its walk sheets, ANIMATION's idles in slices/rig_idles, COMBAT's fight sheets for the board's men), and the
  four women of the roll are on all four; their raw renders are not in the repo (each tool's .gitignore). Re-cutting one
  person consistently is every one of those renders again (about 25 minutes of four cores a person here), or the town shows
  one cut and the fight another (ONE ID, ONE WHOLE PERSON). NEXT: a re-cut tool in the HAIR 3 recut's shape that moves a few
  of each gang's most repeated heads onto these cuts (her cuts on the four women first), then RUN TWO's batch, ANIMATION's
  `people`, RUN TWO's fight-batch, the packs and the index, unedited.
- The hair laws' 2D gates (hair_gate, hair_eight_facings_gate, the graveyard gate, portrait_haircut_gate, hairline_gate,
  hair_match_regression_gate, family_gate) read the alpha's flat wardrobe only: green and unchanged, and they prove nothing
  about a 3D cut (research s6). The 3D proof is the pictures, the kit's own gate (THE MAN IS PARTS: every combination is a
  whole man) and the maker's gate.
