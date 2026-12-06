# CAMP SEVEN: ONE DOG (BUILD 12/6zi), 12/6/26

VAMILY rule 519, the dog's camp side (the coordinator: 'UI NINE made the buy say who got the dog and the belt slot show it (BUILD
12/6j). Make sure the dog at the fire and on the belt are one dog'); rules 499(f)(h), 495, 512.

## 1. How Battle Brothers does it

A hound rides in a brother's accessory slot, one a man (bb_all/1033_Hounds); a killed hound is gone; a hound on a brother who dies is
let loose on his body. Ours (CAMP SIX): a dog that lived with its man dead comes home to the stash.

## 2. Measured before (main 1e7622a59, the demo upright, the stranger's game)

- The Cartel's watch, two taps: 'The Guard Dog is on your belt.'; the crew screen opened on YOU with BELT (DOG) GUARD DOG (UI NINE).
  The save carried guard_dog on YOU's belt. MAKE CAMP (after DONE): the fire drew one Guard Dog, owner YOU. So the bought dog and the
  fire's dog already agreed on the man and the kind.
- What was not one dog: (1) the fire drew only the FIRST belt's dog: a second man's dog was on his belt and nowhere at the fire;
  (2) it lay on the side of the fire farthest from every man, nobody's; (3) a dog that came home to the stash when its man fell (CAMP
  SIX) vanished from the camp, though it was his.
- (A probe trap, not a game bug: the crew screen the buy opens stays over the town until DONE, and a camp made under it never plays
  its set-up. He taps DONE; the gate does too.)

## 3. What is built

- slices/bohemia_camp_look.js campDogs: the fire reads the records the belt and the stash are: every man's belt (one dog a man,
  hounds.json one_a_man) is one dog, and every dog in the stash is one dog (at most 4 drawn). dogSpot: a belt's dog lies BESIDE ITS
  MAN, a step to his side (over half a man's height, never under his feet), facing the fire, the spot farthest from every other man,
  piece and dog; a stash dog lies on the open side of the fire by nobody. A dog killed in a fight is off the belt (BohemiaDogBelt.fell)
  and so off the fire. dogNow() hands every row and every drawn dog (rows, all).
- engine/bohemia_dog_belt.js home(): the dog that comes home to the stash keeps his name ('was'), for the fire and for CAMP SIX's NEXT
  (2), the line on the end screen.

## 4. Measured after

- gates/the_one_dog_gate.js --plant (new, in the suite) 7/0: O1 the buy at the Cartel onto YOU's belt, DONE, MAKE CAMP: one dog, the
  same id, beside YOU (83 px from his place, a man 134), off every man's feet, facing the fire; O2 a second dog on DESI's belt: two
  dogs, each nearer its own man; O3 DESI's dog killed (the fight's own door): one dog, YOU's; O4 DESI fell with his dog alive: it is in
  the stash with was DESI and lies by the fire by nobody; R nothing threw; the plant (__CAMP_NO_DOG) red.
- THE DOG BY THE FIRE 11/0 (D1 RE-AIMED: 'within two men's heights of the fire' became 'beside its man, within one man's height of his
  place'); THE DOG BREAKS LOOSE 8/0; THE DOG FOR SALE 12/0; DEMO BUILD.
- Rule 512: bohemia_camp_look.js +3 KB, bohemia_dog_belt.js +0.1 KB; no picture added to the game.

## 5. Routed

- UI / UI NINE: a tap on a dog at the fire could say whose it is (the camp's tap boxes); not built.
- WORDS (CAMP SIX NEXT (2)): the line for the dog that came home now has the man's name on the item ('was').

[bb] Battle Brothers: one hound a brother, in the accessory slot; between fights it is that brother's.
[analog horror] the night camera finds a dog lying by an empty bedroll; it does not get up when the others do.

## 6. THE DOG CAME HOME (BUILD 12/6zl; its commit 2ab4f037b says 12/6zk, the stamp moved one letter in the push race): CAMP SIX's NEXT (2)

- A dog whose man fell comes home to the stash (engine/bohemia_dog_belt.js home) or stays by him when the stash is full; the shell now
  hands what home() did to the end screen (fight.dogsHome, the alpha's and the demo's fight end, the line that already called after()).
- slices/BOHEMIA_SPOILS_SCREEN.html drawDogHome: his best man still standing (the highest level, YOU among them) says it under the men,
  with his own face and the tag THE DOG: 'Desi's dog came back without him. It's in the stash, if somebody wants it on a belt.' A full
  stash: 'Desi's dog won't leave him. No room in the stash to bring it.' The words are the camp book's (retinue.json staff.words
  dog_home, dog_left, dog_tag; draft), filled by BohemiaCamp.word.
- Gate: THE ONE DOG O5 (the end screen opened the shell's way with the sample fight, DESI dead): TERESA (level 2, the best standing)
  says it with her face; the full-stash line too. ONE DOG 6/0; FOLLOWERS ARE EARNED 13/0; THE RETINUE 29/0. THE SPOILS GATE 18/1, the
  same red on clean main (the walk's level-up tap: a perk is two taps since PERKS SIX's 12/6x; PERKS' to re-aim).

## 7. CAMP SIX's NEXT (1), (3), (4)

- (1) DONE as a gate leg: COMBAT ELEVEN made the caravan stand still (slices/BOHEMIA_FIGHT.html archetypes.staff stands_still). THE CAMP
  IS THE CARAVAN C7 (headless): a crew finds him camped at night, played out on AUTO, 6 of 6 fights, the camp's people never leave their
  tiles by their own pieces, nobody on the fire; planted (stands_still off): red, 49 steps. The on-phone walk at night by eye is not done.
- (3) NOT MINE: the blurred dead tree left of the fire is in the fight board's own ground picture (the camp stands on the fight's board),
  COOK TWO's kit and COMBAT TWO's board. Routed in the handoff.
- (4) MEASURED, NOT A PLACEMENT BUG: 8 camps made off won fights (suburb x3, strip x1, twice: once with a trial rule that laid every
  piece with open ground in the tile row in front of it, once without): no piece's foot on a house tile (fvClear holds) and no piece
  with a house in the row in front, either way. What reads as 'tents on houses' on a suburb board is SIZE: the camp's pieces are drawn
  at the men's size and on the fight's view one tile is one house (A COMBAT TILE IS A HOUSE), so a tent stands about two houses tall
  and its picture lies over the houses beside and behind it. The trial rule changed nothing measurable and was taken out (rule 495: no
  patch that hides nothing). A scale call for DIRECTION and COMBAT TWO (ask row 950).
