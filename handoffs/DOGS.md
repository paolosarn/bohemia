# DOGS -- the handoff block (written only by DOGS, newest first). The chat answers to 'dogs 1'. VAMILY rules 603 and 630, ask rows 1050 and 1105.
DOGS ONE (ask row 1205, the 12/15 round): 12/15 (12/15r) LATEST -- BUILD 12/15r - ONE DOG, ONE BODY, BUILT, NOT YET SEEN.
Record: records/BOHEMIA_DOGS_ONE_ONE_DOG_ONE_BODY_12_15_26.md. Gate: ONE DOG, ONE BODY (gates/one_dog_one_body_gate.js + its hook
gates/one_dog_one_body_hook.js, in the suite, ~4 min). Tool: tools/bohemia_dogs_one_one_dog_one_body.py. Paolo: 'the dogs are weird bro
they look like a coyote but when they attack they look like a dog its buggy and ugly asf man'.
(1) REPRODUCED from his late save (road fight, LET GO, AUTO, every draw of the dog logged by sheet): standing it drew
  slices/rig_idles/beast_feral_dog_shepherd_beast.webp (ANIMATION's 10/23 idles, rendered from the OLD fox-mesh feral dog: a coyote), every
  move slices/fight_rig/beast_feral_dog_shepherd.webp (BEASTS 2's 11/3 mutt of its own body). And his dog WAS the wild Feral Dogs' sheet
  (kind wardog -> ours.beast_rig_looks). The dire wolf and the cave hyena had the same old-model idles.
(2) NOW: his dog is its own animal, a CATCH DOG (pit-and-bulldog cross, reverse brindle, white chest and forefeet, rose ears, thin tail,
  faded blaze-orange cut collar, a shoulder scar): 'war_dog' in tools/bohemia_beasts_every_beast_its_own_body.py (model, coat, stride,
  flop='both') -> reference/models/bohemia/own_body/war_dog.glb -> slices/fight_rig/beast_war_dog.webp (stand/walk/bite/hit/fall),
  slices/rig_idles/beast_war_dog_beast.webp (idles from the same posed model), slices/camp_dog/beast_war_dog_rest.webp
  (tools/bohemia_camp5_the_dog_at_rest.py --dog war_dog; its pack now keeps every dog), slices/market_icons/a_guard_dog.png (icon tool
  re-run). hounds.json guard_dog look.fight/model/breed. BOHEMIA_FIGHT.html __ONE_DOG_ONE_BODY__ dogLook(): a dog of his wears its row's
  look (rigBeast, bodyK), its sheet asked for while on the belt (standingSheets). The wild mutt, dire wolf and cave hyena idles re-rendered
  from their own bodies (same tool, `idles feral_dog_shepherd,dire_wolf,cave_hyena`). The map draws no dog (measured).
(3) WARNING for whoever packs idles: tools/bohemia_animation_everybody_idles.py pack WIPES slices/rig_idles and repacks from local renders
  (not in git): never run it on a box that has not rendered every look; use this lane's tool's `pack <beast>` for one beast.
GATES: ONE DOG, ONE BODY 7/0 (live, rebased on 5b363a56e; --plant wild red live, coyote and idle red), DEMO BUILD 25/0, PAGES PUBLISH
  31/0, THE SHEETS ARE PACKED 4/0; on 423c68191: THE DOG FIGHTS LIKE BATTLE BROTHERS 14/0, THE DOG FOR SALE 12/0, THE FIGHT HOLDS WHAT IT
  DRAWS 6/0, A SHEET IS READ ONCE 4/0, EVERYBODY IDLES 39/2 (main 38/3, men's legs), THE DOG BY THE FIRE 10/1 (red on main too, CAMP's
  night watch leg). Run the live gates one at a time: three browsers at once on this box turned three of them red that are green alone. NEXT: nothing owed on 1205 unless his play shows a break. Not done, named: a VOTE card for the breed (rule 580: his
  look choice; the catch dog is the decided default, the record says why); the coyote and every other beast with no idles still stands
  as its still (the idle gate's P1 lists them, red on main before this).
DOGS THREE (session_01GKDyuvuq73YYKvyqiX8axF): 12/12 (za) LATEST -- BUILD 12/12za - THE KENNELS SELL DOGS, BUILT, NOT YET SEEN.
Record: records/BOHEMIA_DOGS_THREE_EVERY_KENNEL_SELLS_DOGS_12_12_26.md. Gate: EVERY KENNEL SELLS A DOG (gates/every_kennel_sells_a_dog_gate.js,
in the suite, ~4 min). Rule 630 as corrected ('there are kennels in the city... I've seen like 5, 4, 3'), 603, 550, 499(f)(h), 210, 625.
(1) REPRODUCED BY PLAY (records/target/dogs_three/before_*): five kennels in a fresh game: three town kennels (Anarchists 37,28, Homeless
  86,38, Trades 39,39) sold one Guard Dog each through the dog stall's OWN list and two taps; the ANIMAL SHELTER (64,26, THE KENNEL KEEPER)
  sold no dog; THE DOGS' kennel answered nothing once he fell. No other town draws a kennel (all 14 checked).
(2) NOW: the town kennel is the SHOP (BOHEMIA_SETTLEMENT_SCREEN.html: 'dogs' opens shopSheet('kennel'); openB/speak map 'kennel' to the
  'dogs' building; headline 'dog' = an empty ACCESSORY first; wornPiece 'belt' = BohemiaDogStall.itemOf, so the dog he carries goes to the
  stash; no MEND at a kennel; the compare says what a dog does). Double tap = onto the man the compare shows; TO THE STASH = the bag; a dog
  in the bag sells back at any shop. slices/bohemia_dog_stall.js lost its list/taps/buy (roll, itemOf, bought -> __DOG_BOUGHT stay).
  slices/bohemia_map_kennel.js (new, loaded by the map after place_visits): a place with visit.kennel carries a dog shelf atop its card,
  1-2 dogs a delivery on the shops' clock, a double tap buys through BohemiaRoadEvents.apply bats into the stash: the ANIMAL SHELTER
  (real_places.json visit.kennel) and THE KENNEL once THE DOGS fell (locations.json region 'THE KENNEL'; loopTownAt finds it).
  slices/bohemia_camp_look.js campDogs: with no company file yet, the shop's wear lines stand in (a dog bought onto a man lay by no fire).
(3) PROOF: after_* and gate/ and fight_walk/ under records/target/dogs_three (jpg). EVERY KENNEL SELLS A DOG 9/0; THE DOG FIGHTS LIKE BATTLE
  BROTHERS 14/0 (buys through this shop; LET GO, it bites, dies, comes home); RE-AIMED to rule 630 and green: EVERY DOG HE BUYS 11/0, ONE
  DOG IS ONE ITEM 6/0, THE DOG FOR SALE 12/0, THE ONE DOG 6/0, THE DOG BREAKS LOOSE 8/0, THE KENNEL AND THE YARD OPEN 12/0, THE STALL IS
  FOOD 10/0, NO MINI SETTLEMENTS 21/0 (counts choices, not the dog tiles), EVERY SHOP DEAREST FIRST 10/0, EVERY DOG IN AN OLD SAVE 8/0.
  THE BAG IN HIS GAME 13/2 and TWO SCREENS FOR A MAN 73/2: their dog legs green; the 2 reds each (F1/L1 the job fight, T4/T8 the crew
  screen at 390x664) are red on untouched main too (main 9/4 and 48/4), not this lane's. DEMO BUILD and PAGES PUBLISH: see the commit.
(4) NOT DONE, NAMED: Battle Brothers' kennel also sells the ARMOURED wardog every delivery (hounds.json armored_later); the town kennel
  sells the plain one only. every_dog_he_buys' --plant vanish|worn targets the deleted dog-stall buy (the plants say they found no line).
NEXT: nothing owed on 630 unless his play shows a break; the armoured dog waits on the coordinator.
DOGS ONE (session_01GKDyus1X46SLdXBNAb1fMj): 12/11 (a) LATEST -- BUILD 12/11a - THE DOG FIGHTS LIKE BATTLE BROTHERS, BUILT, NOT YET SEEN.
Record: records/BOHEMIA_DOGS_ONE_THE_DOG_FIGHTS_LIKE_BATTLE_BROTHERS_12_11_26.md. Gate: THE DOG FIGHTS LIKE BATTLE BROTHERS
(gates/the_dog_fights_like_battle_brothers_gate.js, in the suite). Rules 603, 499(f)(h), 540, 550, 581, 565.
(1) PLAYED HIS PATH on the demo upright (fresh save and 12/7g's old save): kennel -> stash -> ACCESSORY -> fight -> LET GO -> the dog's
  own turns -> it lives, it dies, its man falls. SIX BREAKS FOUND AND FIXED: (a) LET GO's lit tiles stood off the LEFT EDGE of the glass
  (the still camera, 12/10d, frames men not the ground behind them): armedTiles joins the still camera's one glide out; (b) the dog's
  turn showed a STRIKE well and 'no skills yet, a level brings a perk': its row is 'dog', no buttons, 'fights on its own'; (c) its
  nerve was hidden, RALLY reached it, its step never counted for ENEMY SURROUNDS, its fall shook no other dog: all as the library;
  (d) the collar: his CREW over the fight showed GUARD DOG (and let him take it off) while it fought: COLLAR, slot shut, empty when
  killed; (e) his dog's card wore THEIR red wolf head: its own Shepherd icon; (f) the lineup told the man carrying the dog 'You have
  no skills yet': 'You carry the GUARD DOG. LET GO on your turn...', then loose, then fell.
(2) NOT DONE, NAMED: the warhound (Battle Brothers sells it only in its far north; no such kennel here, numbers in the record s1);
  armoured dogs on the kennel shelf (hounds.json armored_later; the fight already reads a dog's armour).
GATES: THE DOG FIGHTS LIKE BATTLE BROTHERS 14/0 (new, in the suite, ~3.7 min; --plant camera and --plant phone each red), THE FIGHT
  CAMERA HOLDS STILL 22/0, EVERY DOG HE BUYS 11/0, EVERY DOG IN AN OLD SAVE 8/0, ONE DOG IS ONE ITEM 6/0, THE NERVE MATTERS 6/0,
  THE PART BRINGS ITS PERK 17/0, THE DOG BREAKS LOOSE 7/0, THE DOG THE WAY OUT AND THE GOOD TILE 12/0, DEMO BUILD 25/0, PAGES PUBLISH 31/0.
  Picture: records/target/dogs_one/DOGS_ONE_THE_WHOLE_PATH_PHONE_12_11.jpg (one frame a step).
NEXT: nothing owed on rule 603 unless his play shows another break; the warhound and the armoured dog wait on the coordinator.
