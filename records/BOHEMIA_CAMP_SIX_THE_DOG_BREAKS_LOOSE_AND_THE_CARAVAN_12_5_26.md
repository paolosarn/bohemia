# CAMP SIX -- THE DOG BREAKS LOOSE, AND THE CARAVAN PITCHES THE CAMP (12/5/26)

Lane: CAMP SIX (camp-six-01gkdyuu, the camp lane's sixth chat). Brief: VAMILY rules 480, 482, 495, 499 (f)(h), 510 to 515, rule 515(b)
newest ('the camp's people stand at the back of a fight like Battle Brothers' caravan, and you protect them'); CAMP FIVE's NEXT in order;
STAFF SIX decides who of the camp stands in a fight, COMBAT TEN where they stand, the camp is where they come from: keep the three agreeing.
Rule 512: nothing grows past the gated budgets. BUILD 12/5b - THE DOG BREAKS LOOSE, THE CARAVAN PITCHES THE CAMP. BUILT, NOT YET SEEN.

## 1. CAMP FIVE's NEXT (1): A MAN KILLED WITH THE DOG ON HIS BELT
BATTLE BROTHERS FIRST (rule 499(h)). bb_all/1033_Hounds.txt, read in the wiki copy (reference/library/grok/wiki/PAGES_ALL.tar.gz):
'If a brother is killed with the hound still equipped, the hound will be automatically unleashed on top of the dead brother.' And: 'Once
released, the accessory slot will be filled with a collar until the hound is killed or until the battle ends.'
MEASURED BEFORE (main 6c83cf271, headless): a man of his struck down or killed with the Guard Dog on his belt took the dog with him; it
never came onto the board, and the next fight's files still had it on a dead man's belt.
BUILT:
- slices/BOHEMIA_FIGHT.html dogLoose(t), called once at the end of fall(): a man of his side who falls (dead, or struck down: both leave
  the board in a Battle Brothers fight, and the survivor is only known after it) with the dog still on his belt lets it loose on his own
  tile through the same letGo LET GO uses (no cost; it takes the next turn, 'Will act right away'); the event says loose, the fight's
  words say 'TOMAS is down. The dog breaks loose.' / 'You are down. Your dog breaks loose.' (draft). Never for a dog already let go, never
  for theirs, a staff man, a dog or a cardboard decoy.
- records/target/bb/hounds.json loose: the sourced row (the wiki line above); a modder's null keeps the old way.
- engine/bohemia_dog_belt.js home() and after(): a dog that lived while its man died has no belt to go back to. It comes off the dead
  man in every saved file (the climb, the hand-over, a hire's card, the shop's lines: the same offMen a fallen dog uses) and waits in the
  company's stash (bohemia.bag.v1) as the item he wore it as (its picture and words kept); a full stash leaves it, like any piece that
  does not fit. The shell's door (BOHEMIA_ALPHA_0_9.html, the demo cut) calls after() in place of fell() with the camp's stash size.
MEASURED AFTER: headless 8 of 8 (4 struck down, 4 dead) the dog on his tile, the next turn, LOOSE said; 8 of 8 it bites one of theirs
beside it on that turn; once only; a modder's null: no dog. The real fight page on an upright phone: TOMAS down, the dog on his tile,
the turn strip shows the dog next (tools/bohemia_camp6_the_dog_breaks_loose_probe.js).

## 2. CAMP FIVE's NEXT (2): THE DOG'S WORDS ON THE CREW SCREEN
MEASURED BEFORE: one tap on the dog in the stash compared it as a number it does not have: 'GUARD DOG bite 20-35 hits 50 / YOU'S
ACCESSORY: nothing 0' and a '0' on the ACCESSORY slot; the main man read 'YOU'S' on every compare line (weapons too).
BUILT (slices/BOHEMIA_ROSTER_SCREEN.html): dogLine(it, m), three short lines with the game's own stat icons (stat_icons/damage.png,
hp.png): 'GUARD DOG [damage] BITES 20-35 [hitpoints] 50 / YOUR ACCESSORY: nothing / LET GO: IT FIGHTS ON ITS OWN. TAP AGAIN TO WEAR IT.';
no number on the lit slot for a dog (the card and paintCmp both); whose(m): 'YOUR' for the man he made, the first name's otherwise, on
every compare line (the root of 'YOU'S'). The third line is 51 letters, inside the upright phone's line (measured: nothing past the edge).

## 3. CAMP FIVE's NEXT (3): THE CARTS IN A NIGHT SET-UP (by eye)
tools/bohemia_camp6_the_night_setup_probe.js: the demo upright, the cook and the blacksmith hired, HEAL off a town at 22:00. Each cart
rolls in off the road facing east (34 readings each), the cook ends facing the fire (W), the blacksmith at his anvil (N); the carts are
drawn under the night's dusk and read; the fire lights the ring. Nothing threw. One thing seen that is not the carts': a dead tree baked
into the ground picture is blurred with a long dark shadow left of the fire (the ground's, by day too; named, not routed as a defect of
this lane).

## 4. CAMP FIVE's NEXT (4): THE DOG'S FRONT REST FRAME
MEASURED: slices/bohemia_camp_look.js drawDog takes the rest sheet's W row only (mirrored on the fire's other side); no camera of the camp
ever draws the S row. Nothing to build until a camera wants it.

## 5. RULE 515(b): THE CAMP IS THE CARAVAN, THE THREE KEPT AGREEING
Paolo 12/5: 'our camp retinue people... they don't move... that's how Battle Brothers does caravans... you kind of want to protect your
caravan... not every battle... in the outdoors... most of them will.' Battle Brothers (records/BOHEMIA_PAOLO_PLAYS_BATTLE_BROTHERS_FROM_
THE_TOP_11_30_26.md NOTE 14, checked): in escort and caravan fights the wagons stand on the field and do not move; you lose if they die.
WHO OWNS WHAT: STAFF SIX who of the camp stands in a fight (and which fights: 'a town job, a tunnel or a boss den may not'); COMBAT TEN
where they stand and that they stand still; the camp where they come from. MEASURED the seams:
- WHO, ONE PERSON: the fight is handed BohemiaCamp.staff() (person(id): after a death, the new person in the job), the camp draws each
  follower by BohemiaCamp.row(id), which is the same person: they agree (and after a death and a new cook). Nothing to change.
- AFTER A FIGHT (MEASURED BEFORE): every follower who had stood at the back of the fight with his cart rolled into the camp made off that
  fight from 900 px off the road's left, as if he had been somewhere else; his men already walked from where they stood. BUILT: the shell
  keeps each of the camp's people by the follower he is (the kept men's staff field, beside __CAMP_FROM_FIGHT), the camp board passes it
  (fromFight's staff), and the camp starts each follower where he stood (bohemia_camp_look.js folk's stoodStaff), the set-up walking him
  and his cart from there (the pitch's own 'from' path). MEASURED AFTER: the cook and the blacksmith 0 px from where they stood.
  window.__CAMP_CARAVAN_OFF_ROAD: the way it was.
- A FIGHT AT CAMP (MEASURED BEFORE): a crew that found him camped stood the camp's people on the free tiles nearest the fire, so each stood
  away from where the camp had drawn him. BUILT: the camp's hand-over names whose piece (bohemia_camp_board.js handOver 'follower'), and
  the fight's camp branch (BOHEMIA_FIGHT.html deployStaff, campOwnSpots) stands each on the free tile nearest his own piece within two,
  never in front of his front column; no piece or no tile, the fire's ring as before. MEASURED AFTER: 9 of 9 boards each by his own piece.
- ON THE ROAD: the caravan behind his front column, 12 of 12 boards (STAFF 3's gap column; COMBAT TEN keeps it as he makes them still).
GATE: gates/the_camp_is_the_caravan_gate.js (THE CAMP IS THE CARAVAN, in the suite) holds all four seams for the three lanes; --plant
turns C3 and C5 red.
FOR STAFF SIX: when you decide which fights have the camp (515(b)'s 'not every fight'), a fight AT CAMP (FIGHT_OPTS.camp, a crew that
found him camped) always has every one of them: the camp is the caravan. C2 holds it.
FOR COMBAT TEN: when the caravan stands still at the back (515(b)), keep campOwnSpots in the camp branch (a fight at camp starts each
by his piece) and the road caravan behind the front column (C3, C4). The kept men carry staff ids for the camp after (C5).

## GATES (this tree)
THE DOG BREAKS LOOSE 8/0 (new, in the suite; --plant L2 L3 red); THE CAMP IS THE CARAVAN 6/0 (new, in the suite; --plant C3 C5 red);
THE DOG FOR SALE 12/0 (S5 reads the shell's after() door); THE FOLLOWERS ROLL IN 4/0; THE CAMP IS THE FIGHT'S BOARD --quick 10/0;
THE STAFF PUSH A CART 21/0; DEMO BUILD 25/0; PAGES PUBLISH 31/0 (787 MB of 900). RED THE SAME ON CLEAN MAIN, not this build's: THE PATCH
LAYERS 9/2 (R2 FIGHT hooks 457 > 422, R5 a sheets helper), BUILD SIZE 13/8, REPO BUDGET 5/2, THE DOG, THE WAY OUT AND THE GOOD TILE G7
(the way out: 49% -> 55%, the same numbers on main). RULE 512: the alpha and the demo grew 151 bytes each (the stamp and two calls);
the published site 787 of 900 MB; the card's pictures 103 KB and 26 KB.
