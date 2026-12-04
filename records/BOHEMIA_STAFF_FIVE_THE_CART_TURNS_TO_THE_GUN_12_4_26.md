# STAFF 5 -- THE CART TURNS TO THE GUN (12/4/26)

VAMILY rule 502(d) (Paolo 11/30, playing our game: "My staff are not optimized to be scared of ranged weapons. You know the guys
pushing the carts and combat"), STAFF 4's 12/1 NOT DONE ("the cart still faces the nearest foe (turning it to the gun needs his body
to turn too: the UI's facing)"), handed on as STAFF 4's NEXT (3) and this lane's NEXT (1). Rule 482: improve what we have.

## HOW BATTLE BROTHERS DOES IT
- Battle Brothers' shield has no facing: it counts against every blow and shot (records/target/bb/armor.json shields). Ours is a
  CART (rule 471(a): "it's like it's a shopping cart"), and the coordinator's 11/22 default made it count only from the side it faces
  (retinue.json staff.cart: front_arc 1, the three tiles that way), so where it faces is the whole of what it does. Nothing of Battle
  Brothers to copy here; realism first: a man pushing a cart under fire puts the cart between himself and the gun.

## MEASURED BEFORE
- slices/BOHEMIA_FIGHT.html cartTurn: the cart faced the nearest man of theirs on the field, and only after he WALKED (the bell, a
  step; a turn he stood still never turned it). In 30 real fights (the headless rules, day 20, the cook, the scout and the surgeon
  against crews that carry pistols): 133 of 721 camp stops ended with the cart facing something that was no longer the nearest, and of
  the stops where a gun of theirs had him in its sights and no blade was at arm's length, the cart faced that gun at 81 of 119.
- The board turned his standing body to the nearest man of theirs, so a cart turned anywhere else would have pointed away from him.

## WHAT CHANGED (rule 495(e): the cause was in the rule that turns the cart, and in the turn's end that never called it)
- cartThreat(u) (new, beside cartTurn): what would hurt him first, in this order: a man of theirs at arm's length (a blow this turn);
  else the closest gun of theirs that sees him within its reach, the storeys and a step (staffGunOf: a strapped pistol too; nearest
  first, and sight is read for no other gun); else the nearest of theirs. cartTurn faces it.
- endTurn: he swings the cart round at the end of every turn of his, walked or not.
- The board's poseOf: a standing man with a cart turns to the rules' cartFace (the same one-facing-a-twelfth-of-a-beat turn), before
  the nearest-foe turn, so the cart and his body agree.
- FIGHT._t: cartThreat, dir8Of, reachUp for the gates.

## PROOF
- gates/the_cart_turns_to_the_gun_gate.js 5/0 (new, in the suite, about 2 min): T1 721 of 721 camp stops face what would hurt him
  first; with a gun in his sights and no blade at arm's length (117 stops) the cart faced that gun 117 times (the nearest man of theirs
  was that way at 77 of them); T2 14 of 14 stops with a blade at arm's length face one; T3 the body reads cartFace; T4 their shots on
  the camp hit 32.4% (34 of 105) against 36.1% (35 of 97) with the cart to the nearest, the camp dead 42.2% against 41.1% (noise:
  a wire cart is 3 against a shot, so the gain is small and honest); P the nearest-rule faces the gun at 81 of 119 and reads red.
- A wider read, 60 fights each way: their shots that hit the camp 35.8% -> 33.7%.
- THE STAFF PUSH A CART 21/0: C6 re-aimed to the newer rule (the cart faces what would hurt him first; where that is not the nearest it
  must be a gun that sees him: 2 such stops in its 20 fights), never loosened.
- THE STAFF FIGHT TOO 41/0 in two halves (S1-S10 29/0 in 7 min; S11-S13 12/0: S13 the camp in the open against guns 17.1% against
  25.8% with the shots left out, 3.5 against 3.7 shots on the camp a fight). The whole --quick run does not fit 10 minutes on this box.
- The cost: a camp AI step, 20 fights headless, median 0.84 ms against 0.76, p95 3.33 against 3.12, worst 7.0 against 9.1.
- On his phone (tools/bohemia_staff_the_cart_turns_on_the_phone.js, upright, a road fight on day 15, AUTO): the demo, round 3: Danny
  Nguyen (the scout) at 7,14, the nearest man of theirs east at 13,13, a thug with his strapped pistol (it rides Battle Brothers' dagger
  row, our pistol, rule 120(a)) north-east at 13,11: the cart faces NE, is drawn NE and his body stands NE; the worst staff step 8 ms.
  The alpha (--seq 6), round 4, the same: the cart SE to the pistol, the nearest east. The alpha's first two roads ended before a gun
  stood out of line with the nearest man (the moment is the fight's own; the tool says so and takes --event and --seq). VOTE card
  records/target/STAFF5_THE_CART_TURNS_TO_THE_GUN_12_4.webp.

## NOT DONE, NEXT
- A camp person standing in the line of a shot meant for one of his men is still not weighed (STAFF 4's other 12/1 NOT DONE).
- The end screen's follower row walked on the phone (a beast fight: a hunt job; no road event has beasts).
- The Cook and the Alchemist when food has kinds and the game crafts.

[bb Battle Brothers: a shield counts from every side; our cart counts from the side it faces, so it faces the gun]
[analog horror: a shopping cart's wire basket swung toward the muzzle, the man crouched behind it, the rattle stopping]
