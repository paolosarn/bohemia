# STAFF 3, 11/28/26: THE BRIGAND DRINKS, THE CARTS STAND BACK (BUILD 11/28z)

The routine's order (11/28 19:28): "your handoff's NEXT in order (fold this lane's own layers into one module, game identical; the
last camp bodies; his fist on the handle), and his people's walk at his place with HOME BASE 6 if it asks."

## 1. THE LAST CAMP BODY: THE BRIGAND DRINKS (rule 482)
CHARACTER 4 took the row this lane routed (records/BOHEMIA_STAFF_THREE_THE_CAMP_ON_THE_CREW_SCREEN_11_27_26.md section 2) and shipped
BUILD 11/28u THE BRIGAND IS ONE MAN (df7c524d4): re-dressed at the source (a BONE SHOULDER SHIRT under the ash wrap coat, layers that
read apart) and re-made through every set. This lane had re-made him from the unchanged roll in the same hour; that copy was DROPPED
UNSHIPPED because CHARACTER is the wardrobe's one session and shipped first (one system, one session).
On their still: ANIMATION's person_one rendered his 'drink' (the scratch venv's bpy 4.2), ANIMATION's pack matched it to his still at
shape 0.998 and colour 0.5 (bars 0.95 and 5: it refused 0.988 and 25.6 before), the town's index was put back as it was, and he went into
the camp's own cells index (slices/rig_town/rig_staff.json, 14 bodies). records/target/bb/retinue.json gives the brigand "work": "drink".
ALL EIGHTEEN camp people now do their trade by the fire and on his place's camera. Gate C16 raised to 18 of 18 (was 17, the brigand named).
PROOF: tools/bohemia_staff_at_work_on_the_phone.js --all W1-W5 green on the demo upright and sideways ('brigand:drink:anim:drink');
tools/bohemia_staff_at_his_place_on_the_phone.js --all F1-F3 green ('brigand:drink').
SEEN, NOT MINE: on the upright phone the camp's layout puts the brigand's spot at the left edge, half off the glass (the camp's pieces,
CAMP's); sideways he stands whole.

## 2. THE CARTS STAND BACK (STAFF 2's next: a column between his back row and the camp)
MEASURED FIRST (60 AUTO fights each way, 8 of his and 3 staff, the cart gate's fights, the live fight headless):
  no gap      81.7% won, 14.4% of the camp dead, 7.8 rounds, 97% of the camp right behind his back row at the bell
  gap of one  80.0% won, 12.2% of the camp dead, 7.4 rounds,  0% right behind his back row
One fight in 60 is 1.7%: the win is the same; the camp loses a little less; the carts never touch his line in the picture.
BUILT: slices/BOHEMIA_FIGHT.html deployStaff (this lane's __THE_STAFF_FIGHT_TOO__ block) starts the camp gap columns further back
(records/target/bb/ai.json staff_bell.gap = 1, value, source and why, TUNING's draft); a board with no column there keeps the column
right behind his back row. Gate THE STAFF FIGHT TOO S2c: 0 of 300 camp people right behind his back row over 60 boards; a planted old
placement reads 300 of 300 and goes red. The phone walk tools/bohemia_staff_cart_on_the_phone.js green on the demo (the close picture:
the carts a column off his line).

## 3. THE FOLD THIS ROUND: NOTHING MOVED, ON PURPOSE (rule 495(d): only code no other lane is editing that round)
This lane's other layers sit inside screens other lanes are rebuilding this round: his place's forge rows and footage
(BOHEMIA_SETTLEMENT_SCREEN.html __THE_STAFF_PUSH_A_CART__, __THE_CAMP_WORKS_AT_HIS_PLACE__: ARMORY 3 and HOME BASE 6 under rule 496),
and the fight's rules and drawing (COMBAT SIX). Each borrows about ten of its page's own helpers. Next round, when those settle: the
fight's camp blocks into one owning file the fight page loads (the headless tool loads it too), the way the crew screen's camp part is
slices/bohemia_crew_camp.js.

## 4. FOUND ON THE WAY, FOR RUN TWO AND PLUMBER 8 (not built)
RUN TWO's bake (tools/bohemia_run2_no_two_people_alike.py bake) run now would change the map's mix sheets town_2, town_3 and town_4
from 126 to 133 KB each to 330 to 447 KB each (+840 KB): the camp bodies' walk frames this lane rendered 11/21 to 11/27 into
records/run2/people were never baked, and a bake picks them up. CHARACTER 4's bake_rows (one man's rows only) avoids it for a re-make;
a full bake by anyone will take the size. Also: RUN TWO's walk-sheets run now changes person_blues_4's walk sheet (drift, not this lane's).

## 5. HIS FIST ON THE HANDLE: SIZED, NOT STARTED
The cart is drawn beside the body with his arms hanging. A fist on the handle is a second set of body keys for every camp body (his look
is also a townsperson's, so his own fight sheet cannot change): the stand and the six-key walk in eight facings with the left arm posed to
the handle's height (a wagon is pulled, not pushed), through the melee tool's person pipeline (tools/bohemia_animation_melee_in_hand.py
person), then the fight playing them for a staff unit with a cart. About 18 bodies; the site has 20 MB under its cap.
