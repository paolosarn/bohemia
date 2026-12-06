# CHARACTER ELEVEN -- THE MAKER PLAYERS LOVE: THE RESEARCH AND THE COOKED DESIGN (12/6/26, VAMILY rules 518, 556)

HIS WORDS (12/6, rule 518): 'the character customization is bullshit and dog shit. It's terrible.'
RULE 556: the research and the design before the build. This page is written before CHARACTER ELEVEN's first build commit and
every build commit of the round cites it.

## 1. BATTLE BROTHERS FIRST (rule 499(h); reference/library/battle_brothers/10_UI_AND_FEEL.md, 06_BACKGROUNDS.md)
- There is no maker. A new campaign takes a company NAME, a BANNER and an ORIGIN; the men are rolled by background.
- A man's look IS what he wears: his page is a paper doll, and the sprite on the board changes the moment a helmet or a coat
  goes on. His painted face ages with his injuries. The clothes carry most of the pixels of a man at the board's size.
- LESSON FOR US: at our fight size (112 px) the clothes are most of the man. A maker without clothes is a maker of a
  14-pixel head. Clothes come first this round, as Battle Brothers' paper doll would say.

## 2. THE FEEL FOR A CASUAL PLAYER (Stardew Valley, rule 133: the feel only, nothing of its art)
- One screen, everything on it at once, the whole person always in view; a randomize for the whole look; every choice can be
  changed later (stardewvalleywiki.com/The_Player: 'This has no effect on gameplay, can be changed later').
- Many tops, few trousers (112 shirts, 4 pants at the start): the top is what reads.
- LESSON: the dice and the barber we already have. Keep one screen, keep the man in view, and make the TOP the outfit's voice.

## 3. WHAT THE LOVED MAKERS DO, AND WHAT MADE THE BAD ONES BAD (public writing and player threads, read 12/6)
Good (cbr.com best character creators; gamesradar 'a truly great character creator lets the ugly parts in'; gamedeveloper.com
'how to help non-professional players better customize their character faces'):
- APPROACHABLE WITH DEPTH: a short list a casual player finishes in a minute, with room for the fussy player.
- PRESETS AS SHORTCUTS: a good-looking default and a randomize get most players to a man they like in seconds.
- UNDO: the two basic functions are 'undo' and 'recover', so a player compares a change with what he had.
- LET THE UGLY IN: scars, a broken nose, a bad ear. People remember the man with a story on his face (our marks; rule 526,
  morbid realistic, holds).
Bad (pcgamer 'no greater shame... accidentally hideous'; Kotaku's Cyberpunk maker review; Elden Ring, ESO and Enshrouded threads):
- THE LIGHT LIES: the maker's light is not the game's, so the man looks different on the road. The worst-loved complaint.
- SLIDERS THAT BLEED: one slider moves parts of the face it was not about; sliders whose two ends look the same.
- TOO FEW REAL CHOICES: 'everything is pre-made and you can only change your hair and beard' (Enshrouded feedback). That
  sentence describes OUR maker after CHARACTER TEN: skin, hair, colour, beard, mark, all on the head.
- YOU NEVER SEE HIM AT THE SIZE YOU WILL PLAY HIM: a face built at full screen turns into a smudge in the world.

## 4. THE ONE FINDING THAT PROVES US WRONG
CHARACTER TEN's maker is honest in its light (the mirror IS the game's own render, one rig, one sun) and has no sliders, but
four of its five rows change only the head, and the head is about 14 pixels of a 112-pixel man. On the map and in the fight
almost nothing he picked shows. MEASURED on its own kit (slices/man_kit, the front still 'S', 12/6): the man is 1,887 drawn
pixels; his clothes (and two eyes) are 1,406 of them (74%), his skin 232 (12%, hands and face), the scalp's buzz 249; on top a
cut is 264 to 418 pixels (TEMPLE TAPER, LONG DROP), a full beard 31, a cheek scar 3. Three quarters of the man is a jacket and
trousers nobody can change.

## 5. THE COOKED DESIGN (what he sees, hears and does, in order)
1. He sits in the barber's chair (NEW GAME, after the origin; or any town's barber, then 'The mirror'). The lamp flickers on.
   He sees himself, big, breathing, turning once by himself, and his face beside him. As before.
2. A ROW OF TABS at the thumb. NEW: CLOTHES first (Battle Brothers' paper doll: the biggest change on the man), then
   SKIN, HAIR, COLOUR, BEARD, MARK. Every tab fits a phone's width with no scrolling and no word cut off.
3. CLOTHES: each tile is HIM, whole, head to boots, in that outfit, in his own skin and hair. One tap and the mirror wears it.
   A few outfits first, each a real garment through the same rig and the same light as everything else (no swatches):
   his own leather jacket; a long coat (the one long coat, he is the company's killer: TRENCHCOATS ARE FOR BADASSES);
   a work shirt; a sleeveless shirt that shows his arms (so the skin he picks shows on the map); a short coat. Colours from
   the style palette, muted, no rainbow on a person.
4. HE SEES HIMSELF AT THE ROAD'S SIZE: beside the big mirror, the same man at the exact pixels the map and the fight draw
   him. The fix for 'you never see him at the size you play him', and the honest check that his pick reads.
5. UNDO: one tap puts back what he had before the last tap or the last dice (any number of steps).
6. THE DICE rolls a whole man, clothes included. GO keeps him. Nothing pops up, nothing asks.
7. THE MARKS gain the three CHARACTER TEN could not build on his skull: the broken nose, the cauliflower ear, the clouded eye
   (the ugly parts in, section 3).
8. NOT THIS ROUND, SAID WITH ITS REASON (section 6): face shapes and body builds, unless the measurement below says they fit.

## 6. WHAT A FACE SHAPE AND A BUILD COST (measured on the kit, before building)
- Every hair, beard and mark layer was built on YOU's own skull and rendered with YOU's head and jacket as the holdout. A FACE
  SHAPE moves the skull (FACE LENGTH, CRANIUM, JAW: the book's 21 shapes are those dials), so every cut and beard would sit
  off it; doing it right is a set of layers per shape. A BUILD moves the shoulders and the arms (the body tool's shoulders and
  belly dials push the arms out), so YOU's gun sheet would no longer sit in his hands, and every outfit would need a body per
  build (outfits x builds). Each is built only where its own measurement says the layers still fit; the rest is named in the
  ship record, not faked.

## 7. HOW IT IS CHECKED (the gate, played as he plays)
- Every outfit composes into every sheet the game reads (fight, idle, stills, map, face) for dice men; the outfit's base is
  framed exactly as YOU's (the same render size, the same ground, the same scale), so his guns sit in his hands.
- At 390 x 844 and at a cheap laptop's 1366 x 768: every tab and tile is on the glass, none under another thing, no word cut;
  one tap changes the mirror; UNDO puts it back; the road-size man is drawn at the fight's scale.
- Rule 512: the kit's bytes before and after, and only the outfit he wears is loaded in the game.

[bb Battle Brothers has no maker: a man is his background, his gear and the scars on his painted face. Ours lets him choose all three.]
[analog horror: the clothes hang on a rail behind the chair; whoever wore them last did not come back for them.]
