# DOGS ONE: THE DOG FIGHTS LIKE BATTLE BROTHERS (12/11/26)

VAMILY rule 603, ask row 1050. Paolo, in caps: 'THE DOG ACCESORY SHIT STILL ISNT FIXED DID U EVEN DO THEIR COMBAT LIKE IN BATTLE
BROTHERS?' The third time on the dog (rules 540, 581, 581(c) came first). 'Still' is his play, so this lane played his path on the
demo at phone size, a fresh save and an old one, and fixed every break on it. Gate: gates/the_dog_fights_like_battle_brothers_gate.js
(THE DOG FIGHTS LIKE BATTLE BROTHERS, in the suite). Session session_01GKDyus1X46SLdXBNAb1fMj.

## s1 BATTLE BROTHERS FIRST (rule 499(h)), from the library

Read off reference/library/grok/wiki/PAGES_ALL.tar.gz (bb_all/1033_Hounds, 2174_Wardog, 2176_Wardog Bite, 2182_Warhound):

| what | Battle Brothers | ours before this round | ours now |
|---|---|---|---|
| wardog numbers | 50 hits, 50 melee, 20 / 25 defence, 130 fatigue, 40 resolve, 130 initiative, 12 AP | the same (hounds.json guard_dog) | the same, checked by B0 |
| warhound numbers | 70 hits, 55 melee, 20 / 20 defence, 140 fatigue, 50 resolve, 110 initiative, 11 AP; only in northern kennels | none | none (s5: no northern kennel in this valley) |
| the bite | 20-35, 40% armour damage, 10% direct | the same | the same |
| Unleash | 3 AP, 15 fatigue, any adjacent unoccupied hex | 3 AP, 15 fatigue, a free tile next to him on his storey | the same, and the tiles are now on the glass (s2 break 1) |
| it acts | 'Will act right away after being unleashed'; 'You can not control Wardogs you release' | the next turn is the dog's, AI | the same; its turn shows no button of his (break 2) |
| the collar | 'the accessory slot will be filled with a collar until the hound is killed or until the battle ends' | the slot still read GUARD DOG while it fought, and could be taken off | COLLAR in the slot, shut; empty if the dog is killed (break 4) |
| its morale | 'Hounds have their own separate morale'; not immune to morale; rally does not touch hounds; a hound's check can set off checks on other hounds; hounds count for surround | it had the nerve but nothing showed it; RALLY reached it; its step never counted for ENEMY SURROUNDS; its fall shook no other dog | its nerve is drawn on the board and the card; RALLY skips it; its step counts; another dog of his checks (break 3) |
| its death | immune to injuries; 'Will not affect your brothers morale if it dies' | down is dead; no check on his men | unchanged |
| its man dies | 'the hound will be automatically unleashed on top of the dead brother' | dogLoose (CAMP SIX) | unchanged, walked in D11 |
| after the fight | alive: back in the slot; killed: gone | engine/bohemia_dog_belt.js after | unchanged, walked in D9 and D10 |

## s2 PLAYED AS HE PLAYS: THE BREAKS FOUND

Demo, phone upright (390 x 844), a crew of three, real taps on the glass. Every step of the path was walked and photographed.

1. LET GO HAD NOTHING TO TAP. The fight camera holds still since 12/10d (rule 588(a)) and frames the men, never the ground behind
   his back rank. Pressing LET GO lit the three free tiles beside YOU, and all three stood 10 points past the LEFT EDGE of the glass
   (tile 3,6 at x = -10.5). A finger could not let the dog go at all. FIX: slices/BOHEMIA_FIGHT.html armedTiles: a skill pointed at a
   tile (LET GO, FOOTWORK, the DECOY) counts its lit tiles with the men, so the still camera's one glide out (never in, never a
   chase) brings them onto the glass; and when the whole fight is too wide for the glass even at the far stop (found on a later
   run: one lit tile still 'off the screen'), the frame is his man and the tiles he lit, at the same zoom; after his tap the men
   off the glass bring the whole fight back the same way (holdsAt). Measured after: every lit tile seen, every run.
2. THE DOG'S TURN LOOKED LIKE HIS. On the dog's own turn the phone showed its bite as a STRIKE well and said 'GUARD DOG has no skills
   yet. A level brings a perk.' FIX: the fight marks the row 'dog' (hud, #skills data-whose); the phone shows the empty wells of a
   turn that is not his and says 'GUARD DOG fights on its own. Once it is let go, nobody can call it back.' (bb_all/1033_Hounds: no
   recall.)
3. ITS NERVE WAS HIDDEN, AND RALLY REACHED IT. nerveFace skipped the dog, so a dog that broke and ran did it with no mark. RALLY's
   targets took the dog in. ENEMY SURROUNDS ignored a dog's step. A dog's fall shook no other dog. All four now as the library says
   (s1).
4. THE COLLAR. His CREW on the phone opens the crew screen over the fight. With the dog loose and biting, YOU's ACCESSORY still read
   GUARD DOG and a second tap took it off. FIX: slices/BOHEMIA_ROSTER_SCREEN.html looseDog: over a fight, a man whose dog is loose
   and alive wears COLLAR in the slot and the slot is shut; a killed dog leaves it empty. hounds.json collar is the sourced row.
   (Found on the pictures: the UI kit's paint layer drew a stray icon in the empty slot, because the save still holds the dog until
   the fight ends; slices/bohemia_ui_materials.js now leaves a slot marked collar 'gone' empty, and D10 counts its icons.)
5. THE CARD WORE THEIR MARK. His dog's card and turn-strip face was THEIR red wolf head. Now it wears the picture he bought it by
   (hounds.json look.icon, the fight's own Shepherd).
6. THE LINEUP SAID HE HAD NOTHING. On the lineup the man carrying the dog read 'You have no skills yet. A level brings a perk.', as if
   the dog never came. Now: 'You carry the GUARD DOG. LET GO on your turn, onto a free tile beside you.'; once loose, 'Your GUARD DOG
   is loose. Its collar stays in your ACCESSORY until the fight ends.'; once dead, 'Your GUARD DOG fell. Its collar went with it.'

What was already right and is now walked end to end: the kennel buy lands in the stash; the map's CREW shows it; one tap puts it in
the ACCESSORY; the man carries it into the fight (the roster's company() hands gear.belt's id); LET GO costs 3 AP and 15 fatigue;
the dog takes the next turn and bites with its own 50 hits; a dog alive at the end is back in the slot; a dead one is gone from
every saved file; a man who falls with the dog on him lets it loose on his own tile; an old save's dogs (12/7g) are in the stash and
fight the same way.

## s3 THE GATE

THE DOG FIGHTS LIKE BATTLE BROTHERS (gates/the_dog_fights_like_battle_brothers_gate.js), the demo upright, a picture a step:
B0 the library's numbers; D1 buy; D2 the stash; D3 on the man; D4 the lineup and the LET GO well; D5 LET GO, every lit tile seen;
D8 the collar over the fight; D6 its own turn; D7 its blood, armour and nerve; D9 home alive; D10 it dies, gone for good; D11 its
man falls; O1 an old save; R nothing threw. Each fight's end is made on purpose (every man of theirs down by the fight's own fall,
or the dog's), so each branch is proven every run, never left to the dice. Plants: --plant camera, --plant phone.

RESULT: see s6. About 3 minutes 40 seconds on this box (under the suite's 10 minute cap).

## s4 NOT DONE, AND WHY

- THE WARHOUND. Battle Brothers sells it only in kennels at 70% and up of the map's latitude (its north, with the barbarians). This
  valley has no north of that kind and three kennels (Anarchists, Homeless, Trades). A heavier breed is a new item with its own
  drawing; nothing was invented here. Its numbers are in s1 for the lane that adds one.
- ARMOURED DOGS. Battle Brothers' kennels also sell wardogs in armour (55, and 85 heavy, player-made). hounds.json armored_later
  holds the rows; no shop sells them yet. The fight already reads a dog's armour (armH/armB), so it is a shelf row, not a fight change.

## s5 FILES

slices/BOHEMIA_FIGHT.html (armedTiles, stillPoints, stillCam's fit; hud's data-whose 'dog', data-dog, data-dogout; dogFace and
drawPortrait; nerveFace; ripple, surroundCheck, rallyable), slices/bohemia_phone.js (the dog's turn, dogSays), slices/
BOHEMIA_ROSTER_SCREEN.html (looseDog, collarSay, slotEl, equip, unequip), slices/bohemia_ui_materials.js (the paint layer leaves a
gone collar's slot empty), records/target/bb/hounds.json (collar, behaviour
morale_own), gates/the_dog_fights_like_battle_brothers_gate.js, gates/bohemia_gates.py.

## s6 RESULTS

- THE DOG FIGHTS LIKE BATTLE BROTHERS: 14 passed, 0 failed (14/0 in 223 s before the last camera fix, then 14/0 in 214 s after it and
  14/0 again on the cut demo). PLANTED: --plant camera turns D5 red (the camera keeps 0 of the lit tiles); --plant phone turns D5 and D6 red
  (the dog's turn shows his buttons again).
- THE FIGHT CAMERA HOLDS STILL 22/0 (the still camera with the lit tiles in it), THE NERVE MATTERS 6/0 (--fast), THE PART BRINGS ITS
  PERK 17/0 (RALLY with the dog left out), THE DOG BREAKS LOOSE 7/0 (--no-page), THE DOG, THE WAY OUT AND THE GOOD TILE 12/0
  (--no-page), DEMO BUILD 25/0, PAGES PUBLISH 31/0; EVERY DOG HE BUYS 11/0, EVERY DOG IN AN OLD SAVE 8/0, ONE DOG IS ONE ITEM 6/0
  (they read the crew screen this round changed).
- Full suite unmeasured since main 3d992d986 (rule 13: the pre-push pass above is the gates that read the files in this diff).

## s7 THE PICTURES

records/target/dogs_one/DOGS_ONE_THE_WHOLE_PATH_PHONE_12_11.jpg: one frame per step on the phone upright, in his order (buy, the
ACCESSORY, the lineup, LET GO, the lit tiles, the dog out, the collar, its own turn, the bite, home in the slot, the slot empty after it
fell, its man falls and it breaks loose).
