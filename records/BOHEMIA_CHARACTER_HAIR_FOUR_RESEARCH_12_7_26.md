# CHARACTER [hair four]: THE FAUXHAWK WOLF CUT AND HER CUTS -- THE RESEARCH, BEFORE THE BUILD (12/7/26)

Rule 556 (research how awesome it can be before you build his idea), written and pushed before the first build commit of
VAMILY rules 595 and 596. HAIR FOUR, the CHARACTER lane's hair.

HIS WORDS (12/7): 'Bro, I need a fauxhawk shag wolf cut immediately in this bitch' (rule 595). 'do research on emo side part
for girls and stuff... I need all my fiance's hairstyles. There's one like that, you got bangs too and shit' (rule 596).
STANDING (596(c)): these are CUTS, never a person's likeness. No face, name or picture of anyone is copied; if he sends
pictures of the cuts she wears, the cut alone is copied.

## 1. HOW IT IS MADE TODAY (measured, so the new cuts take the road that already works)
- The WOLF CUT he called 'pretty good' (HAIR_VERDICTS_WAVE1_8_1_26.txt) was a FLAT cut in the alpha's 2D wardrobe
  (genHair vol 2, side 1.30, front 0.30, back 8, flare 0.08). It was killed in hair round 4 (8/20) with twelve others for ONE
  render defect (the east and west facings), and the post-mortem says a fresh cook answering the slot is legal once E/W
  render right (gates/bohemia_graveyard.txt). It is a tombstone in the 2D build and stays one.
- Since 10/18 every new haircut is SCULPTED IN 3D on PORTRAIT's starred head (the barber on the skull), rendered through
  DIRECTION's master rig: HAIR 1 (8 cuts), HAIR 2 (12), HAIR 3 (12), 35 in the barber's book
  (records/target/character/BOHEMIA_THE_BARBERS_BOOK.json). That rig is what fixed the E/W defect (the eight-facings gate's
  numbers). So the path to copy is HAIR 3's: a module of cuts (tools/bohemia_character_hair_four.py) the barber's build()
  calls, the eight turns and the portrait off one model, the book, then:
  * THE MAKER (CHARACTER TEN/ELEVEN, rule 518): the made man is PARTS on one rig (slices/man_kit); every book cut is a layer
    rendered on YOU's skull and tinted in the game. The barber's 'The mirror' and NEW GAME's chair are the same screen
    (engine/bohemia_main_man.js). A new cut joins as a new layer, rendered the way CHARACTER ELEVEN added the three marks
    (layers on the kit's own base, checked to sit in the kit's own boxes, no re-pack of the others).
  * THE VALLEY'S PEOPLE: HAIR 3's re-cut (tools/bohemia_character_hair_three_recut.py) moves people off crowded cuts onto
    new ones and RUN TWO's batch re-renders them whole (walk, stand, portrait, mouths: one id, one whole person).
  * THE PORTRAIT: the face he talks with is the kit's face frames (the same model), so a cut on the made man is on his
    talking face too; a rolled person's portrait is rendered off the same model as his body.

## 2. BATTLE BROTHERS FIRST (rule 499(h))
Battle Brothers draws a brother's head as three layers from long lists (hair, beard, head), and its barber (a town building)
lets you change them for crowns; age walks a man down the hair list (grey, receding, bald). Its lists are men's and mostly
short, long, shaved, receding, braided; there is no crest and no swept fringe in them. What we take: THE BARBER IS WHERE
YOU CHANGE IT, a new cut is a new entry in one list every person draws from, and the crowd should read by life and age.
What we add, our own way: the cuts a 2050 valley's young would really wear, men and women both (Battle Brothers has no
women in its company; our crowd has them).

## 3. THE REAL WORLD: HOW A BARBER CUTS THEM (sources at the end)

### 3a. THE FAUXHAWK WOLF CUT (rule 595)
THE WOLF CUT, as a barber cuts it: the crown and top short and choppy so they sit up, the back left long, layers through
everything between; the sides layered and kept longer, usually with a razor or point-cutting for a shaggy edge. The line
between a wolf cut and a mullet is THE SIDES: a mullet keeps the sides short with the length all at the back; a wolf cut is
blended, the sides layered long, the back only a little longer. Trimmed every six to eight weeks to keep the layers.
THE FAUXHAWK, as a barber cuts it: a longer strip down the middle (top at least ~4 inches, texture chopped in so the peak
does not fall flat), the sides cut short WITHOUT shaving (a #2 to #4 or scissors), and styled by pushing the middle up and
forward into a ridge, the sides pushed toward the middle. A mohawk shaves the sides; that is the whole difference.
THE TWO TOGETHER (what we build): the wolf cut's layered sides and longer back (the sides kept, never shaved, scissor
layers over the tops of the ears, flicked out) and, instead of the wolf's choppy crown, the fauxhawk's middle strip left
long and pushed up and forward into a ridge of pointed pieces that pinch to the middle. A mid-weight wax/clay look, not wet.

HOW IT FALLS, ALL EIGHT FACINGS (A HAIRCUT READS FROM EVERY ANGLE):
- S (front): the ridge stands over the middle of the forehead as a peak, the skin of the forehead clear (nothing over the
  eyes); the sides frame the face to the cheekbone with two short wisps at the temples; the outline is a soft triangle on
  top of a shaggy round.
- SE / SW (three-quarter): the ridge's pieces read one behind the other, leaning forward; the near side's layers over the
  ear flick out at the tips; the back's longer layers show past the neck on the far side.
- E / W (profile, his old complaint): the most important view of a fauxhawk: the ridge's PROFILE rises from the front
  hairline to its peak over the front of the top and steps down to the crown, the tips leaning forward; under it the sides'
  layers over the ear; behind, the back layers to the collar, hanging BEHIND the head (the dead mullet's fall came down the
  middle in profile).
- NE / NW / N (the back three): the ridge seen from behind is a line of pieces down the middle of the crown; the crown's
  short choppy layer stands off the back of the head; the back falls in pointed layers to the collar in a soft V, the sides
  blending into it at the ears. Never a bowl's hem.

### 3b. THE EMO AND SCENE FAMILY (rule 596)
Everything in this family starts from a DEEP SIDE PART and long SIDE-SWEPT BANGS cut to fall over one eye (the defining
feature, ending at the cheekbone or the chin), with choppy layers made by point-cutting (scissor tips up into the hair) or a
razor at 45 degrees; flat-ironed straight for emo, the crown teased and stacked for scene. The near relatives a woman in a
broke 2050 valley would really wear, each named for the game:

1. EMO SIDE PART (FIRST): a deep part about two thirds of the way to one ear; the long bang swept from it across the
   forehead and down over the far eye to the cheek; the rest straight and flat-ironed to the shoulders, the tips point-cut;
   the crown flat. Eight facings: S the bang hides one eye, the other eye and the part are clear, straight sides to the
   shoulders; SE/SW the bang's sweep reads as one diagonal mass across the face; E/W one profile shows the bang hanging in
   front of the face to the cheek, the other the small side tucked straight down past the ear, the length behind the head
   to the shoulders; N/NE/NW a straight dark curtain to the shoulders, the part's line visible off-centre on the crown.
2. SCENE CHOP ('the same with choppy layers'): the same deep part and bang; the crown cut short and stacked so it stands up
   (the teased top), razor layers stepping down to past the shoulders. Eight facings: the stacked crown makes a bump on top
   in every profile and from behind; the layers read as steps, shorter over longer.
3. STRAIGHT CURTAIN ('a straight curtain with a heavy fringe'): long, straight and heavy to the chest, the fringe cut
   blunt and straight across at the brows. Eight facings: S a straight fringe line and two straight panels framing the face;
   E/W the fringe's edge sticks out over the brow, the length a straight sheet behind the shoulder; back a solid sheet with
   one blunt hem.
4. SIDE SWOOP ('a short choppy cut with a long side fringe'): short and choppy at the back and the sides (the nape, the
   tops of the ears), and the same long side fringe swooped across over one eye to the cheekbone. Eight facings: from
   behind it is a short choppy cut, from the front it is all fringe; the profile on the fringe side shows the swoop hanging
   in front of the face, on the other side a short choppy side.
5. NEAR RELATIVES, named, not made this round: the HIME CUT (cheek-length blunt side panels, a straight fringe, long
   behind); the long SHAG WITH CURTAIN BANGS (the softer cousin of the wolf cut); the PIECEY PIXIE with a side bang.

## 4. THE GRAVEYARD, READ FIRST (A DEAD SHAPE DOES NOT COME BACK UNDER A NEW NAME; gates/bohemia_graveyard.txt)
- MOHAWK w3 (8/2): 'it's like a rectangle on someone's head', third strike, the crest closed. NEW BECAUSE: a fauxhawk KEEPS
  ITS SIDES (rule 595(c), his own line): a shell and scissor layers over the sides and the ears; and its ridge is not a slab:
  separate pointed blades, thin across the head, that pinch to the middle and rise and fall from front to crown.
- LIBERTY SPIKES (off-centre spikes): one ridge down the middle, the pieces leaning together, not spikes radiating.
- MULLET w3 (8/2): 'the fall came down the MIDDLE in profile instead of behind the head'; the shape (short sides, long back)
  is dead. NEW BECAUSE: the wolf's sides are layered long, the back stops at the collar and blends into them (the back's
  longest lock under 2.2 times the side's; a mullet is short sides and a tail), and every back lock hangs behind the head.
- DUSK SHAG, ASH SWEEP, WOLF CUT, FRINGE (round 4, 8/20): ONE render defect judged thirteen times (the east and west
  facings), not a shape verdict; 'a fresh cook answering this slot is legal ONLY after the E/W facings render correctly'.
  NEW BECAUSE: 3D on the rig that fixed E/W. ASH SWEEP was a grey faded sweep with a fade (vol 1, side 0.70, front 0.18,
  back 3, fade 8): none of her cuts has a fade, and the emo bang crosses the face, it does not sweep back.
- SIDE PART w3 (8/2): first 'isn't really doing a side part at all... go more to one side', then killed on the sideways
  views (the same E/W defect). NEW BECAUSE: his own rule 596 (12/7, after the kill) names the deep side part with bangs;
  the part here is two thirds of the way to the ear and its bang crosses the whole forehead over the other eye, the thing
  the dead men's side part never had; and it is 3D.
- POMPADOUR (8/1): 'looks like a skinny beanie' (the volume read as headwear). NEW BECAUSE: no lifted, smooth front: the
  fauxhawk's front is separate pointed blades with gaps at the hairline; the scene chop's height is stacked pieces at the
  crown, not a smooth dome.
- CHIN BOB (a curtain to the jaw all round, HAIR 3's list): the straight curtain falls to the chest, the side swoop is
  short at the back.
- HEAVY FRINGE (HAIR 1, HELD, not dead: the light row on W): the straight curtain's fringe is the same idea at a different
  length; if the straight curtain fails the light row the same way it is held the same way.
The 2D build's hair graveyard gate (dead DIALS strip and tie in the alpha's genHair) is untouched: nothing here is a 2D
row, so it stays green and keeps guarding the flat wardrobe.

## 5. THE DESIGN (what he sees, at the game's sizes)
- At 1:1 a head is about 21 px (a pixel about 15 mm of clay): the cut is its SILHOUETTE. The fauxhawk's ridge must stand
  at least 3 px over the skull to read (about 45 to 60 mm of clay at its peak), and the sides must be visibly hair (8 to
  12 mm of shell plus layers), so the outline is a peak on a shaggy round, never a peak on a bare skull.
- At the portrait's 128 (a pixel about 3 mm) the pieces show: the ridge's blades, the point-cut tips, the bang's strands.
- THE MAKER: each cut is a layer on his own man, tinted to any of the nine hair colours; the mirror shows it turning.
- THE TAKES (rule 580: a look is his): the fauxhawk wolf cut in three takes, A the peak (the ridge tall, the back to the
  collar), B the low ridge (lower, wider, messier), C the long back (the back grown past the collar); A is worn meanwhile.
  The emo side part in two takes: A to the shoulders, straight; B longer, to the collarbone, with razor steps. A is worn.
- THE VALLEY: the young of the Colorful, Anarchists, Volunteers and Blues; the emo family on women first (rule 596(d)),
  anyone at the barber.
- [analog horror] a cut held in place with candle wax and spit because the gel ran out with the dollar; the bang over one
  eye hides the eye that does not open right any more.

## 6. THE FINDING THAT PROVES US WRONG
The game's hair laws were written for the flat 2D wardrobe and its gates (hair_gate, hair_eight_facings_gate,
hair_graveyard_gate) read only the alpha's genHair rows: a 3D cut is invisible to every one of them. The 3D cuts are held to
the laws by the barber's own sheet and the guide's light row, not by those gates. So 'every hair gate green' proves the
flat wardrobe is still whole; the proof that THESE cuts read from all eight facings is the pictures, the turns in the
maker, and the guide's numbers in each render's rig.json. Named for PLUMBER: a 3D leg for the eight-facings gate is owed.

## SOURCES (words, no pictures copied)
- Yahoo Style, 'Here's what to ask your barber for if you want a wolf cut'; Luxe Digital, 'Wolf cut for men'; American Salon,
  'How-to: the wolf cut'; Sam Villa, 'The wolf cut'; MasterClass, 'Wolf cut hair'.
- Hairfinder, 'The faux hawk haircut'; FashionBeans, 'Barber-approved faux hawk hairstyles'.
- wikiHow, 'Get emo hair'; Sunber Hair, 'What's emo hair?'; StyleCraze, 'Emo hairstyles for girls'.
- Alternative Press, '10 scene hair trends from the 2000s'; Hairfinder, 'Scene hair'; Who What Wear, '2000s hair trends'.
