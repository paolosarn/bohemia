# FIXES TWELVE: EVERY DOG HE BUYS (12/7/26)

VAMILY rule 581, ask row 1007. Paolo 12/7: 'Bro I just bought 5 dogs, they go in the inventory slot like anything else, where tf
are the dogs I bought.' Rules read: 210, 495, 540, 549, 550, 565(d), 580(d), 581. BUILD 12/7i - EVERY DOG HE BUYS.

## 1. REPRODUCED FIRST, AS HE DID (rule 581(c))

The demo (slices/BOHEMIA_DEMO.html, the stranger's game, fog on), a phone upright (390 x 844), a fresh company of three (YOU, DESI,
RAUL), the first kennel of the valley (Anarchists; the kennels this game: Anarchists, Homeless, Trades). A kennel breeds one dog a
delivery (Battle Brothers' kennel row, R 0), so the five were bought over five deliveries, two taps each, then the inventory opened
from the map. Tool: the scratch repro, now the gate's B and I legs.

| buy | where the buy put it | what opened |
| --- | --- | --- |
| 1 | YOU's ACCESSORY (`belt`), unasked | the crew screen on YOU |
| 2 | DESI's ACCESSORY, unasked | the crew screen on DESI |
| 3 | RAUL's ACCESSORY, unasked | the crew screen on RAUL |
| 4 | the END of the stash ('Every ACCESSORY is full, so the dog waits in your stash.') | nothing |
| 5 | the end of the stash | nothing |

The inventory from the map then showed YOU's card (GUARD DOG in his ACCESSORY) and two small dog tiles at the end of the stash. The
other two dogs were only on DESI's and RAUL's cards, one tap and one card each away. Nothing was deleted: the saved files held three
belts and two stash dogs. But of five he paid for, the screen he opened showed one on a man and two pictures, with nothing that said
where the rest were, and the stash (where every bought thing goes in his head, and in Battle Brothers') held two of five.

## 2. THE CAUSE, IN ONE LINE (rule 495(e))

slices/bohemia_dog_stall.js buy(): a dog took its own path, `man()` = 'the first man with an empty belt' and `HOST.wear(item, m,
{slot: 'belt'})`, so the BUY chose who got each dog; only when every belt was full did it reach the stash.

## 3. THE FIX, AT THE ROOT

- **slices/bohemia_dog_stall.js buy()**: a bought dog is ONE ITEM IN THE STASH, every time (HOST.stash, the same push every bought
  thing that is not worn takes). Five bought is five in the stash. Nobody is given a dog by the buy.
- **The inventory opens on it at once** (UI NINE's door of rule 519(a), kept): the crew screen on INVENTORY (the door hands the
  ACCESSORY slot, so rule 549(b) opens screen two), on the man ONE TAP on a dog in the stash gives it to (YOU while your ACCESSORY is
  empty, else the first man whose is, else YOU, where a tap swaps), his ACCESSORY lit, and his line: 'The Guard Dog is in your stash.
  Tap it to put it in your ACCESSORY.' / '5 dogs are in your stash now. Tap one to put it in your ACCESSORY.'
- **He puts each in the ACCESSORY of the man he picks**: the crew screen's own one tap (rule 519(b)), unchanged.
- **Nothing he pays for vanishes**: a full stash refuses the buy before any money moves ('Your stash is full. Make room in it and
  he's yours.'), and the dog stays on the shelf.
- The dog man's words say where it went ('Sold. He waits in your stash. Put him in a man's ACCESSORY and let him go when they close
  in.' / 'Sold. That's 5 of mine waiting in your stash...'); the one-tap line before the buy: 'It goes in your stash, and from there in
  any man's ACCESSORY.'; the kennel's row: 'IT GOES IN YOUR STASH. IN A MAN'S ACCESSORY IT ATTACKS WHEN YOU LET IT GO.' All draft:true;
  WORDS FIVE's check reads 605 lines, 0 fail.
- **Dead code out (rule 495(b))**: UI NINE's whoSays (a man's face at the kennel saying the buy gave him the dog: nobody is given one
  now), whoHas, mine, noBelt; the town screen's DOG_STALL host lends no `wear`, `manWord` or `manSays` any more (nothing called them).
- Not touched: slices/BOHEMIA_ROSTER_SCREEN.html (UI TEN's this round): the fix needed nothing of it.

The rule's own words allow 'or it goes there only when he picks the man at the counter': the kennel has no man-picker, and adding one
would be a second way to do what the inventory's one tap already does, so the stash is the one door; the inventory he lands in IS
where he picks the man.

## 4. THE GATE (rule 581(d)): gates/every_dog_he_buys_gate.js, EVERY DOG HE BUYS, in the suite

Played as he plays: the demo, a fresh company of three, five dogs bought at a kennel with his two taps. Every count is read OFF THE
GLASS: a dog counts only where it is drawn and nothing is over it, the phone included (the element's middle, checked frame by frame
from the top page down to the crew screen).

- B1..B5 each buy: the price taken once, the shelf down one, the inventory opens at once on INVENTORY with k dogs in the stash, each
  seen, on nobody, the line saying how many and where; DONE (the phone's DONE, as he presses it) leaves nothing on the glass
- I1 the map's CREW: the five, each once
- P1 one tap each with YOU, DESI, RAUL shown: three on the men (GUARD DOG on each ACCESSORY on the glass), two in the stash, five in all;
  DONE: the saved company holds three, the stash two
- S1 the game's save, the link opened again on the same phone (CONTINUE): the same five, the same three men
- F1 a second phone, its stash full (36): the buy takes nothing and says so, the dog stays on the shelf
- F2 the stash at thirty pieces: the dog bought is seen on the glass at once
- R nothing threw

Results: phone 11/0, laptop (--profile laptop, 1366 x 768, a mouse) 11/0. Planted: `--plant vanish` (the stash push dropped: paid,
gone) B1 red; `--plant worn` (the dog put on YOU unasked) B2 red.

## 5. THE CHECKERS THE NEWER RULING MOVES (re-aimed to rule 581, none loosened)

| gate | the leg | before | now | result |
| --- | --- | --- | --- | --- |
| ONE DOG IS ONE ITEM | C1 | the buy put it on one man | in the stash on nobody; ONE tap puts it on the man shown; then one man, stash none | 6/0 |
| THE DOG FOR SALE | A2, A3, B1 | 'crew screen' in the stash line; the town's CREW; B1 onto YOU's belt | the stash line says stash and ACCESSORY; A3 uses the inventory the buy opened; B1 in the stash, no wear line, the inventory open | all green |
| ONE DOG (camp) | O1's buy | bought onto a man's belt | bought into the stash, his one tap in the inventory, the phone's DONE; the buy taps twice again if a busy box missed the second (three at most) | 8/0 alone with --plant |
| THE BAG IN HIS GAME | D1, D2 | on a man's belt, the crew screen on him; his face at the kennel says it | in the stash on nobody, the inventory on the man a tap gives it to, his ACCESSORY lit, ONE tap; no man's face claims a dog | D legs green; F1, L1 red as on main (ask row 990) |
| THE KENNEL AND THE YARD OPEN | A1 | the door only when a man got it | in the stash, on nobody, the door open | 12/0 alone (A5 flaked once under three browsers, green alone and on main) |
| TWO SCREENS FOR A MAN | DOG | the buy opens the crew screen on INVENTORY | unchanged, still true | 75/0 |

## 6. THE PRE-PUSH PASS (rule 13(a)) AND MAIN'S REDS

Green: EVERY DOG HE BUYS 11/0 (phone and laptop), the six above, THE TOWN WORDS ARE WHOLE ENGLISH 10/0, THE STALL IS FOOD 10/0,
ATTEMPT 15/0. Red the same on main 85aec689a/b508d1e3f, none of them this change: THE VOICE HOLDS H1/P (a places line), GATE REGISTRY
(50 old orphans; EVERY DOG HE BUYS is registered), LANGUAGE (the feed's Spanglish twins 183/45 over 171/46), THE PATCH LAYERS R1
(city world 163 > 160), R2 (fight 469 > 422), R5 (92 > 90); the town screen's counts unchanged (61/441/0).

## 7. THE PICTURES (rule 565(d); no VOTE card: rule 580(d), a fix is not a look-or-sound choice of his)

- records/target/FIXES12_EVERY_DOG_HE_BUYS_12_7_phone.webp: BEFORE (main, 5 bought: YOU wears one unasked, two at the end of the
  stash) | NOW the inventory as the fifth buy opens it (five in the stash, YOU's ACCESSORY lit, the line) | one tap each (three on the
  men, two in the stash) | after a save and a load.
- records/target/FIXES12_EVERY_DOG_HE_BUYS_12_7_laptop.webp: the fifth buy's inventory and after the load, 1366 x 768.

## 8. SEEN ON THE WAY, FOR THEIR OWNERS (not touched here)

- UI TEN (slices/BOHEMIA_ROSTER_SCREEN.html): on a phone upright the crew screen's line under the slots starts under a row of small
  figure pictures at its left edge, so the first word ('5 dogs...') sits under them; and picking a man draws his talking card across
  the middle of the screen over the empty ground (the P1 picture: DESI's card while RAUL is picked).
- Every gate that closes the crew screen with the screen's own #done on a phone: the phone carries DONE now (slices/bohemia_phone.js
  .crewp .cdone); the screen's #done is not on the glass, so such a close can silently leave the door open (this gate's first cut did,
  and every later buy then re-read the same door).

[bb Battle Brothers: everything you buy goes into the stash, and you equip a brother from the stash on his character screen; the
hound rides in the accessory slot only when you put it there]
[analog horror: five leashes paid for, and the kennel's ledger says where each one went, in the stash, in order, nobody's yet]
