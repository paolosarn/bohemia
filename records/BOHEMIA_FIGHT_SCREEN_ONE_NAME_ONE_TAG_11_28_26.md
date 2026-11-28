# FIGHT SCREEN 5 -- BUILD 11/28zh ONE NAME, ONE TAG A MAN (11/28/26)

The coordinator's round for FIGHT SCREEN 5 (VAMILY rules 482, 493, 495; 461(c) amended): play five fights on a slowed phone, upright and
sideways, against the new hard gangs and their champions; fix what a new player would miss; fold this lane's marked pieces into their
module where PLUMBER 9's gate names them. EYES 2's rows 796 and 797 (records/BOHEMIA_EYES_TWO_THE_STRANGER_AND_THE_KILLERS_AGAIN_11_28_26.md)
were this lane's and are fixed first.

## THE FIVE FIGHTS (the demo, the phone slowed four times where FRAMES=1)
tools/bohemia_fight_screen_the_walk.js took two new bands (THE BANDS: heavies, the heavies led by their champion's kind, orc_warrior_champion,
late, three skulls; hired, a late three-skull hired-guns band, BESTIARY 4's 11/28n).
1. HEAVIES upright, FRAMES=1 (and PROFILE / TRACE re-runs on the sheet's close): WIPED OUT (a fresh crew against a late three-skull band, as
   BESTIARY 4 meant). FOUND: closing a man's sheet froze one frame 617 ms and stuttered 2 s.
2. HIRED upright, stills: the glass read clean (no card on another, nothing cut, nothing off); WIPED OUT; the end screen says it plainly.
   FOUND: the phone said 'No skills on this man yet' under a card that was not the man the buttons are for.
3. HIRED on its side, stills: clean; the fix of 2 seen ('RAUL has no skills yet').
4. HEAVIES on its side, FRAMES=1: the sheet's stretches 6.2 and 4.9 fps at 4x, the fight's frame loop starved (3 hud() calls in 3.7 s);
   manPaint once 196 ms (NEXT).
5. A ROAD CHAMPION on its side (tools/bohemia_fight_screen_the_champion.js, El Quemado with his named piece), and the six staged guns both
   ways (tools/bohemia_fight_screen_the_aim_line.js). FOUND: his named piece had a third name in the well.

## WHAT WAS FIXED, AND WHERE THE CAUSE WAS (rule 495(e))
- ROW 797, THE TAGS OVER THE MEN (slices/BOHEMIA_FIGHT.html placePick, placeHurts, tagOver, the frame's tick): the receipt tag ('SHOOT 55%')
  was laid by its own sums 10 points over the man's hurt tag and hid it ('55% -23', the belt's middle house, and every single shot). Now the
  man picked carries ONE tag, the receipt with his take ('SHOOT 55% -23'), placed by the one placer; every tag a frame lays is kept
  (UI.tagsLaid) and a tag that would lie on one already laid stands just above it (a shotgun's two men side by side). Measured both ways,
  six guns: before 1 to 3 pairs on top of each other a scene, now 0.
- ROW 797, 60/55: the aim-line tool's own staging grew a man's blood past his most; the tool grows his most with it.
- THE BELT AND THE ROCKET LOST THEIR WORDS (found on the way): ARMORY 3's 11/28p re-wrote weapon_shapes.json from armory.json, and the 'aim'
  words FIGHT SCREEN 4 had put straight into the shapes file were not in armory.json, so the belt said 'The blast strikes 3 of theirs' again.
  The words now live in armory.json's fire_shapes (the file the armory tool writes from); its writer reproduces the shapes file byte for byte.
- ROW 796, ONE WEAPON, ONE NAME: the sheet's line said his job ('MACE', the weapon's class; 'SWORD' for a man of yours) over a well that said
  the weapon in our words ('PIPE', 'BLADE'); the well says it now, once. And a champion's NAMED piece (ARMORY 3's) read 'CLAYMORE' in the well
  while his prize said 'THE HEADLINER': objName() says a named piece by its own name everywhere the fight names a weapon; armName() drops the
  'the' in a sentence that owns it ('Your Headliner'). Before: 'MACE', 'PIPE', 'THE JACKPOT' on one sheet; now 'THE FORECLOSURE' in the well
  and the prize.
- WHOSE BUTTONS (slices/bohemia_phone.js P.abilities): the note under the big row named no one, so with a level 16 champion on the card it
  read as his. It names the man the row is for ('You have no skills yet.', 'RAUL has no skills yet.'), read off the fight by rowMan()
  (BOHEMIA_FIGHT.html: the man he places on the lineup, else whose turn; hud() uses the same function).
- THE SHEET'S CLOSE (slices/bohemia_ui_nothing_pops.js copyOf): a card leaving goes back into the phone as a copy, and the copy read every
  computed property of every node (about 350 each, a sheet's 200-odd nodes). It reads the properties that lay out and paint a box
  (COPY_PROPS). copyOf on a sheet's close at 4x: 495 ms -> 62 ms (the profile's inclusive time); the close tap's own task 91 ms (trace).
  THE PHONE IS THE DOOR 17/0 and NOTHING POPS UP 23/0 on it.

## THE FOLD (rule 495(b)(c), PLUMBER 9's gate)
hud() wrote seven data attributes on the fight's own bar every frame (#ap rounds, dry, carry, out, spent; #cls plate, says) for one reader,
the phone's card, which picked them back out of the DOM. Now cardSays(v) in BOHEMIA_FIGHT.html works them out in one place when the phone
asks (P.man, by UI.cardId, as a champion's read is); hud() writes none of them. THE PATCH LAYERS: FIGHT hook lines 427 -> 423 (the ratchet
lowered); blocks 28, overrides 0.

## GATES
THE PRESS IS SAID 8/0 (new A6: one tag a man, none on another, on the glass; planted with TAG_PLANT, red); A CHAMPION READS 10/0 (new C8: one
weapon, one name; red on the page before this build: line 'MACE', well 'PIPE', prize 'THE JACKPOT'); THE MAN'S CARD ON THE PHONE 22/0, run in
three parts (--part=real 15/0, --part=plantsA 3/0, --part=plantsB 4/0: whole it outran ten minutes, and rule 461(c) keeps gates in the
foreground; the parts read the real runs of the same tree); THE PHONE 268/0; THE PHONE IS THE DOOR 17/0; NOTHING POPS UP 23/0; DEMO BUILD
25/0; THE PATCH LAYERS ONLY GO DOWN 11/0 (tightened). Full suite unmeasured since the suite line.

## NEXT (in the handoff)
(1) The fight's frame loop starves on its side at 4x after the sheet (3 hud() calls in 3.7 s, 4.9 fps; the board's drawMan/blitManNow and
sheetDraw/sheetIsPacked are most of the sampled time: COMBAT SIX's held sheets); one manPaint of 196 ms (the card's face on first draw?):
TRACE it. (2) Rule 133's OUTCLASSES YOU chevrons stand on every head of a late hard gang against a fresh crew (by rule; for his eye).
[bb Battle Brothers names a named weapon by its own name in its tooltip and the loot alike; ours now says it once, the same everywhere]
[analog horror: one paper tag over each man, and the one your finger is on says what it will cost him]
