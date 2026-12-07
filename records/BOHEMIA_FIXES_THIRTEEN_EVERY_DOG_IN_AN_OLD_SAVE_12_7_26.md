# FIXES THIRTEEN: EVERY DOG IN AN OLD SAVE (12/7/26)

VAMILY rule 581(c), ask row 1028. Paolo 12/7, after BUILD 12/7i - EVERY DOG HE BUYS was live (b57cdee72): 'Bro, how are dogs in my
inventory not fixed [in] the update, what the fuck.' Rules read: 495, 540, 549, 565(d), 581 (a) to (c). BUILD 12/7m - EVERY DOG IN AN
OLD SAVE. No VOTE card (a fix, rule 580(d)).

## 1. REPRODUCED FIRST, AS HE PLAYS (rule 581(c)(1))

**The old save.** `node gates/every_dog_in_an_old_save_gate.js --make` plays BUILD 12/7g's own kennel (its dog stall and its town
screen, served out of git at b57cdee72^) on the demo, a phone upright: a fresh crew of three (YOU, DESI, RAUL), five dogs bought at
the Anarchists' kennel over five deliveries with two taps each, the town left, the game's save. The old buy put dogs 1 to 3 on YOU,
DESI and RAUL's ACCESSORY unasked, 4 and 5 at the end of the stash. The phone's whole storage is kept as
`gates/fixtures/old_save_12_7g_five_dogs.json` (40 keys): his game as the old code left it.

**That save in today's demo (12/7i), CONTINUE through the title:**

| where he looks | what he met |
| --- | --- |
| the saved files | three dogs on the men (the hand-over and the climb), two in the stash |
| the phone | STASH 2/36 (he bought five) |
| the phone's CREW on the map | the STATS screen (YOU has a point to spend, so the crew screen opens on screen one, rule 549) |
| INVENTORY | YOU's ACCESSORY says GUARD DOG, two dog tiles in the stash; DESI's and RAUL's dogs only on their own cards |
| a town's CREW | the same |

So his continued game looked exactly as broken as before 12/7i: of five he paid for, the screen showed two pictures in the stash and
one on the man he was looking at, and the phone counted two.

**The fresh buy, checked again (rule 581(c)(2))**: EVERY DOG HE BUYS on today's demo: phone 11/0, laptop 11/0 (each of five buys in
the stash and seen at once, on nobody; the map's CREW five; one tap each; save and CONTINUE; a full stash refused; a busy stash).

**The demo really serves 12/7i to a returning phone**: the `pages` run for b57cdee72 concluded SUCCESS at 05:31 (12/7); slices/sw.js
fetches every page with `cache: 'no-store'` and every script, data file and page a page asks for with `cache: 'no-cache'` (a 304 when
nothing changed), so the phone that opens the one link gets the deploy on its next open. The live site itself cannot be read from this
box (the proxy refuses github.io); the deploy is read from GitHub's own workflow record.

## 2. THE CAUSE, IN ONE LINE (rule 495(e))

12/7i changed only the BUY (slices/bohemia_dog_stall.js); the dogs the old buy had put on his men live in the saved files (the
hand-over bohemia.company.v1, the climb bohemia.climb.v1, a hire's card, the shop's lines), and nothing that loads a game ever read
them again.

## 3. THE FIX, AT THE ROOT

- **engine/bohemia_dog_belt.js** (the module that owns a dog on a man in every saved file) **stashOnce()**: once a phone, when the
  game loads (the shell loads this file before any screen reads the crew, A HIRE IS LOCKED IN's way), every dog on a man's ACCESSORY
  comes off him in all four files and goes into the stash as ONE item. A man has one ACCESSORY, so one dog a man however many files
  name it: nothing doubles. A full stash keeps the dog on him: nothing vanishes. A dead man's record is left alone. The mark
  `bohemia.dogs.stash.v1` (kept through NEW GAME) means it never runs twice, so a dog he puts on a man himself stays put.
- **engine/bohemia_crew_door.js** (the one door to the crew screen): the first door after the mending that does not ask for STATS
  opens on INVENTORY, on YOU, his ACCESSORY lit, with the buy's own line: **'5 dogs are in your stash now. Tap one to put it in your
  ACCESSORY.'** Once. From the map's CREW or a town's CREW alike.
- **One line, one place (rule 495(b))**: the line moved out of the kennel (bohemia_dog_stall.js tell) into the same module
  (`BohemiaDogBelt.stashLine`); the buy and the mending say it from there. The town screen now loads that module before the kennel
  (one script tag, no patch block).

## 4. FOUND BY PLAYING, FIXED TOO (rule 581(c)(3)): A NEW GAME KEPT THE OLD STASH

Real taps on NEW GAME over the old save (on 12/7i: NEW GAME, then TAP AGAIN; from the coordinator's 12/7k it asks three times, each tap 0.8 s apart, and keeps the old game aside first): the company, the climb and the hand-over were forgotten, and
**the stash kept all five dogs**: a brand-new company opened its inventory on dogs it never bought (and on every other piece the old
company carried). The cause: the title's NEW GAME wipe (forget(), slices/BOHEMIA_ALPHA_0_9.html) names 34 of the old company's files
and not its stash, bohemia.bag.v1. Now it does. Battle Brothers: a new company starts with its own stash. The demo is cut fresh.

## 5. THE GATE (rule 581(c)): gates/every_dog_in_an_old_save_gate.js, EVERY DOG IN AN OLD SAVE, in the suite

The old save put on a fresh phone once, CONTINUE through the title; every count read OFF THE GLASS (tools/bohemia_dog_glass.js, the
one reader both dog gates now use: a dog counts only where it is drawn and nothing covers it, the phone included).

- O1 the files after the load: no man's ACCESSORY holds a dog in any file; the stash holds the five, each once
- O2 his finger on the phone's CREW on the map: INVENTORY, the five seen in the stash, on nobody, the line seen
- O3 a town's CREW: the five seen, each once
- O4 one tap gives a dog to YOU, DONE, the save, the link opened again: YOU still has it, four in the stash, five in all, no line again
- T1 a second phone, a town's CREW first: INVENTORY, the five, the line
- N1 a third phone, NEW GAME under his finger until the title goes (three spaced taps since 12/7k): the new company's stash holds no dog, no man wears one, no dog line
- R nothing threw

| run | result |
| --- | --- |
| phone (390 x 844) | 8/0 |
| laptop (1366 x 768, a mouse) | 8/0 |
| --plant norepair (the mending switched off) | O1 and O2 red on the phone and the laptop: the old save as he met it |
| today's main before the fix | O1 to T1 red (5 of 7) |

## 6. RE-AIMED, NONE LOOSENED

THE DOG BREAKS LOOSE P1 was red on main since 12/7i (measured on main without this change): the buy now opens the inventory at once
over the town, and the gate then pressed the town's CREW under it and waited 30 s. It now meets the dog on the screen the buy opened
(CREW only when none opened), as THE DOG FOR SALE's A3 does. 8/0.

EVERY DOG HE BUYS reads the glass through tools/bohemia_dog_glass.js (its helpers moved there, unchanged, so both dog gates read the
screen one way): phone 11/0, laptop 11/0.

## 7. THE PRE-PUSH PASS (rule 13(a)) AND MAIN'S REDS

Green: EVERY DOG IN AN OLD SAVE (phone 8/0, laptop 8/0; --plant norepair red on both), EVERY DOG HE BUYS 11/0 phone and laptop, ONE DOG IS ONE ITEM 6/0,
THE DOG FOR SALE (all green alone; B1 missed a double tap once under two browsers), ONE DOG 8/0 (--plant), THE KENNEL AND THE YARD
OPEN 12/0, TWO SCREENS FOR A MAN 75/0, THE DOG BREAKS LOOSE 8/0, WHO YOU HIRE FIGHTS 21/0 (it runs the title's NEW GAME wipe), DEMO BUILD 25/0, PAGES PUBLISH 31/0,
ATTEMPT 15/0, THE TOWN WORDS ARE WHOLE ENGLISH 10/0. Red the same on main without this change: GATE REGISTRY (50 old orphans; EVERY
DOG IN AN OLD SAVE is registered), THE PATCH LAYERS R1 (city world 163 > 160, the town screen 61 > 57), R2 (fight 469 > 422), R5 (92 > 90).

## 8. THE PICTURES (rule 565(d))

- records/target/FIXES13_EVERY_DOG_IN_AN_OLD_SAVE_12_7_phone.webp: BEFORE (today's demo before this fix, his old save: CREW opens
  STATS; INVENTORY shows two dogs and YOU's, STASH 2/36) | NOW the map's CREW: INVENTORY, five dogs, the line, STASH 5/36 | a town's
  CREW: the five | one on YOU after a save and a load | a NEW GAME: STASH 0/36.
- records/target/FIXES13_EVERY_DOG_IN_AN_OLD_SAVE_12_7_laptop.webp: BEFORE and NOW at 1366 x 768.

## 9. SEEN ON THE WAY, FOR THEIR OWNERS (not touched here)

- UI (the crew screen, rule 549): the phone's CREW opens STATS whenever a man has a point to spend, so after any level-up he meets
  his stats, not his stash, and must tap INVENTORY to find what he bought. That is rule 549's own rule (STATS while a level waits),
  kept; this fix opens INVENTORY once for the mended dogs only.
- The trade the mending makes: a dog he put on a man HIMSELF during the hours 12/7i was live goes back to the stash once too (no file
  marks who put it there). Nothing is lost; the line tells him where they are; one tap puts it back.

[bb Battle Brothers: everything a company owns that no brother wears sits in the stash; a new company starts with its own]
[analog horror: five leashes on the ledger, three of them hanging off men who never asked; the ledger is read again on the next
light, and the leashes are all back on the hook]
